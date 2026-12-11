
const Appointment = require("../models/Appointment");

const createAppointment = async (req, res) => {
  try {
    const {
      doctorName,
      appointmentDate,
      appointmentTime,
      consultationType,
    } = req.body;

    if (!doctorName || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required appointment details.",
      });
    }

    const appointment = await Appointment.create({
      user: req.user._id,
      doctorName,
      appointmentDate,
      appointmentTime,
      consultationType: consultationType || "Online",
    });

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully.",
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to book appointment.",
    });
  }
};

const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      user: req.user._id,
    }).sort({ appointmentDate: 1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch appointments.",
    });
  }
};

const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    appointment.status = "Cancelled";
    await appointment.save();

    res.status(200).json({
      success: true,
      message: "Appointment cancelled successfully.",
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to cancel appointment.",
    });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
  cancelAppointment,
};
