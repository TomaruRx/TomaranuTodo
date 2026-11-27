import { useEffect, useId, useRef, useState } from "react";

const AvatarPicker = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const headingId = useId();

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !pickerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="avatar-picker" ref={pickerRef}>
      <button
        ref={buttonRef}
        type="button"
        className="profile-avatar"
        aria-label="アイコンを選択"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((current) => !current)}
      />
      {isOpen && (
        <div
          id={menuId}
          className="avatar-picker-menu"
          role="dialog"
          aria-labelledby={headingId}
        >
          <div className="avatar-picker-heading">
            <h2 id={headingId}>アイコンを選択</h2>
            <button
              ref={closeButtonRef}
              type="button"
              className="avatar-picker-close"
              onClick={() => {
                setIsOpen(false);
                buttonRef.current?.focus();
              }}
            >
              閉じる
            </button>
          </div>
          <div className="avatar-picker-content" />
        </div>
      )}
    </div>
  );
};

export default AvatarPicker;
