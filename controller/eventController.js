import { eventModel } from "../model/eventModel.js";
import cloudinary from "../config/cloudinary.js";
import { findById } from "../utils/query.js";

export const createEvent = async (req, res) => {
  try {
    const { name, description, location, capacity, price, date, time, booked } =
      req.body;
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }
    const result = await cloudinary.uploader.upload(req.file.path);
    const imageUrl = result.secure_url;
    const available = capacity - booked;
    const event = await eventModel.create({
      name,
      description,
      location,
      capacity,
      price,
      date,
      time,
      availableSeats: available,
      image: imageUrl,
      organizer: req.user._id,
    });
    return res
      .status(201)
      .json({ message: "Event created successfully", data: event });
  } catch (error) {
    console.error("ERROR", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllEvents = async (req, res) => {
  try {
    const events = await eventModel.find();
    return res
      .status(200)
      .json({ message: "successfully fetched events", events });
  } catch (error) {
    console.error("ERROR", error);
    return res.status(500).json({ message: "Internal sever error" });
  }
};

export const updateEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { price, time, date } = req.body;
    const edit = await eventModel.findByIdAndUpdate(
      eventId,
      {
        price,
        date,
        time,
      },
      { new: true },
    );
    return res
      .status(200)
      .json({ message: "Event updated successfully", edit });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getSingleEvent = async (req, res) => {
  try {
    const { eventId } = req.params;

    if (!eventId) {
      return res.status(400).json({
        message: "Event ID is required",
      });
    }

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    return res.status(200).json({
      message: "Successfully fetched event",
      event,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const { eventId } = req.params;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    if (event.organizer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You can only delete your own events",
      });
    }

    const activeBooking = await Booking.exists({
      event: event._id,
      status: "confirmed",
    });

    if (activeBooking) {
      return res.status(400).json({
        message: "Event cannot be deleted,it has active bookings",
      });
    }

    await Event.findByIdAndDelete(event._id);

    return res.status(200).json({
      message: "Event deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
