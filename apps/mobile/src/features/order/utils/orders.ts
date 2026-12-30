import { palette } from "@/src/constants/colors";

export const getStatusColor = (status: string, theme: any) => {
  switch (status?.toLowerCase()) {
    case 'completed':
    case 'delivered':
      return theme.accent;
    case 'pending':
      return palette.orange;
    case 'processing':
      return palette.blue;
    case 'shipped':
    case 'delivering':
      return palette.purple;
    case 'cancelled':
      return theme.danger;
    default:
      return theme.muted;
  }
};

export const formatDate = (dateString: string) => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateString;
  }
};

export function getStatusLabel(status: string) {
  switch (status?.toLowerCase()) {
    case 'pending':
      return 'Order accepted';
    case 'processing':
      return 'Preparing your food...';
    case 'shipped':
    case 'delivering':
      return 'Courier is on the way 🛵';
    case 'delivered':
    case 'completed':
      return 'Delivered! 🎉';
    default:
      return status;
  }
}

export function formatStatus(status: string) {
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
}

export function formatItemCount(count: number) {
  return `${count} ${count === 1 ? 'item' : 'items'}`;
}

const FINISHED_STATUSES = ['delivered', 'completed', 'cancelled'];

export function isFinishedStatus(status: string) {
  return FINISHED_STATUSES.includes(status.toLowerCase());
}
