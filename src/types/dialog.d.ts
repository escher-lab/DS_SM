// Allow React JSX attribute `closedby` on native <dialog> per Modern Web Guidance
import 'react';

declare module 'react' {
  interface DialogHTMLAttributes<T> extends HTMLAttributes<T> {
    closedby?: 'any' | 'closerequest' | 'none';
  }
}
