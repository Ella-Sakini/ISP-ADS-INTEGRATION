// Mock payment service for paid packages (KES).
export const paymentService = {
  async initiatePayment({ packageId, phoneNumber }) {
    await new Promise((r) => setTimeout(r, 700));
    if (!phoneNumber || phoneNumber.length < 9) {
      return { ok: false, error: "Enter a valid M-Pesa phone number." };
    }
    return { ok: true, reference: `ZR-${Date.now()}`, packageId };
  },

  async confirmPayment(reference) {
    await new Promise((r) => setTimeout(r, 900));
    return { ok: true, reference, status: "CONFIRMED" };
  },
};
