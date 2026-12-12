export function formatOrderStatus(status) {
  switch (status) {
    case 'in_process':
      return 'In Process';
    case 'pending':
      return 'Pending';
    case 'accepted':
      return 'Accepted';
    case 'out_for_delivery':
      return 'Out for Delivery';
    case 'delivered':
      return 'Delivered';
    default:
      return status || 'Pending';
  }
}

export function formatPaymentStatus(order) {
  if (order.payment_method === 'upi') {
    if (order.payment_status === 'paid') return 'Verified & Paid';
    return 'Verification Pending';
  }
  return order.payment_status === 'paid' ? 'Paid' : 'Unpaid (Cash on Delivery)';
}

export function getOrderUpdateMessage(order) {
  if (order.status_message) return order.status_message;
  switch (order.status) {
    case 'in_process':
      return `Order is In Process — verifying your UPI payment${
        order.upi_txn_id ? ` (Txn: ${order.upi_txn_id})` : ''
      }. Delivery updates will start once verified.`;
    case 'pending':
      return 'Order placed via Cash on Delivery. Pending store confirmation.';
    case 'accepted':
      return order.payment_method === 'upi'
        ? 'UPI payment verified! Your order is confirmed and being prepared for dispatch.'
        : 'Your order has been accepted and is being prepared.';
    case 'out_for_delivery':
      return 'Your order has been dispatched and is out for delivery.';
    case 'delivered':
      return 'Your order has been delivered! Thank you for shopping with Nazaakat.';
    default:
      return '';
  }
}
