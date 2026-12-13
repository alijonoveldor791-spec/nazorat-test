// Asinxron amal tugaguncha holatni ko'rsatadi va takror chaqiruvni bloklaydi.
import { useEffect, useRef, useState } from 'react';
import { useToast } from '../components/toast-context.jsx';

export function usePendingAction(action) {
  const [pending, setPending] = useState(false);
  const locked = useRef(false);
  const mounted = useRef(true);
  const { toast } = useToast();
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const run = async (...args) => {
    if (args[0]?.type === 'submit') args[0].preventDefault();
    if (locked.current || !action) return;
    locked.current = true;
    try {
      const result = action(...args);
      if (result && typeof result.then === 'function') {
        setPending(true);
        return await result;
      }
      return result;
    } catch (error) {
      toast(error instanceof Error ? error.message : "Amalni bajarib bo'lmadi.", true);
    } finally {
      locked.current = false;
      if (mounted.current) setPending(false);
    }
  };
  return { pending, run, locked };
}
