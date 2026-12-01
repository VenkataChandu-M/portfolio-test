import { useCallback, useRef } from "react";

export default function SpotlightCard({
  as: Tag = "div",
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);

  const handlePointerMove = useCallback((event) => {
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }, []);

  return (
    <Tag
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`spotlight ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
