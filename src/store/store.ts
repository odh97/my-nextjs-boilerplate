import type { StateCreator } from 'zustand';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export function baseStore<T extends object>(initializer: StateCreator<T, [['zustand/immer', never]], [['zustand/devtools', never]]>) {
  return create<T>()(devtools(immer(initializer)));
}
