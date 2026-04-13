import { ref } from 'vue';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error' | 'primary' | 'secondary' | 'accent' | 'neutral';

export interface Toast {
  id: string;
  message: string;
  variant?: ToastVariant;
  duration?: number;
}

const toasts = ref<Toast[]>([]);

export const useToast = () => {
  const add = (toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    const duration = toast.duration || 3000;
    
    toasts.value.push({ id, ...toast });
    
    if (duration > 0) {
      setTimeout(() => {
        remove(id);
      }, duration);
    }
    return id;
  };

  const remove = (id: string) => {
    const index = toasts.value.findIndex(t => t.id === id);
    if (index > -1) {
      toasts.value.splice(index, 1);
    }
  };

  const success = (message: string, duration?: number) => add({ message, variant: 'success', duration });
  const error = (message: string, duration?: number) => add({ message, variant: 'error', duration });
  const info = (message: string, duration?: number) => add({ message, variant: 'info', duration });
  const warning = (message: string, duration?: number) => add({ message, variant: 'warning', duration });

  return {
    toasts,
    add,
    remove,
    success,
    error,
    info,
    warning
  };
};
