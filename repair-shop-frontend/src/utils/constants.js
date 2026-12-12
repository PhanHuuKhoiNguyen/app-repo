// Dùng đường dẫn tương đối: trình duyệt tự ghép với domain hiện tại (https://thangnguyen.id.vn)
// Ingress route /api và /ws về backend nên không cần CORS và không bị Mixed Content.
// Chỉ bị ghi đè khi VITE_API_URL / VITE_WS_URL được truyền lúc build.
export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
export const WS_URL = import.meta.env.VITE_WS_URL || '/ws';

export const TOKEN_KEY = 'access_token';
export const REFRESH_TOKEN_KEY = 'refresh_token';

export const TICKET_STATUS_COLORS = {
  RECEIVED: 'blue',
  DIAGNOSING: 'orange',
  QUOTED: 'purple',
  APPROVED: 'cyan',
  REPAIRING: 'geekblue',
  COMPLETED: 'green',
  DELIVERED: 'success',
  CANCELLED: 'default',
  REJECTED: 'red',
};

export const INVOICE_STATUS_COLORS = {
  UNPAID: 'red',
  PARTIALLY_PAID: 'orange',
  PAID: 'green',
};

export const TICKET_STATUS_LABELS = {
  RECEIVED: 'Đã tiếp nhận',
  DIAGNOSING: 'Đang chẩn đoán',
  QUOTED: 'Đã báo giá',
  APPROVED: 'Khách đồng ý',
  REPAIRING: 'Đang sửa chữa',
  COMPLETED: 'Đã hoàn thành',
  DELIVERED: 'Đã bàn giao',
  CANCELLED: 'Đã hủy',
  REJECTED: 'Từ chối',
};
