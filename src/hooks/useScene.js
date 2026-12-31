import { useLayoutEffect, useRef } from 'react';

// Runs one of the scenes in src/lib/ on an element: scene(element) returns its clean-up.
export default function useScene(scene) {
  const ref = useRef(null);
  useLayoutEffect(() => scene(ref.current), [scene]);
  return ref;
}
