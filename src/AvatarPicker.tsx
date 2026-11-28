import { useEffect, useId, useRef, useState } from "react";
import icon00 from "./assets/avatars/icon00.png";
import icon01 from "./assets/avatars/icon01.png";
import icon02 from "./assets/avatars/icon02.png";

const avatarStorageKey = "TodoApp.avatarId";

const avatarOptions = [
  { id: "icon00", src: icon00, label: "アイコン00" },
  { id: "icon01", src: icon01, label: "アイコン01" },
  { id: "icon02", src: icon02, label: "アイコン02" },
];
const avatarSlots = Array.from(
  { length: 8 },
  (_, index) => avatarOptions[index] ?? null,
);

const AvatarPicker = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAvatarId, setSelectedAvatarId] = useState<string | null>(() => {
    try {
      const savedId = localStorage.getItem(avatarStorageKey);
      return avatarOptions.some((option) => option.id === savedId)
        ? savedId
        : null;
    } catch {
      return null;
    }
  });
  const selectedAvatar = avatarOptions.find(
    (option) => option.id === selectedAvatarId,
  );
  const pickerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const headingId = useId();

  useEffect(() => {
    try {
      if (selectedAvatarId === null) {
        localStorage.removeItem(avatarStorageKey);
      } else {
        localStorage.setItem(avatarStorageKey, selectedAvatarId);
      }
    } catch {
      // 保存できない場合も、画面上でのアイコン選択は継続する。
    }
  }, [selectedAvatarId]);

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
        aria-label={
          selectedAvatar
            ? `アイコンを選択（現在：${selectedAvatar.label}）`
            : "アイコンを選択"
        }
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((current) => !current)}
      >
        {selectedAvatar && (
          <img
            src={selectedAvatar.src}
            alt=""
            className="profile-avatar-image"
          />
        )}
      </button>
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
          <div
            className="avatar-picker-content"
            role="list"
            aria-label="アイコン候補"
          >
            {avatarSlots.map((option, index) => (
              <span
                key={option?.id ?? `empty-${index}`}
                role="listitem"
                aria-label={option ? undefined : `空き枠${index + 1}`}
              >
                {option ? (
                  <button
                    type="button"
                    className="avatar-picker-option"
                    aria-label={`${option.label}を選択`}
                    aria-pressed={selectedAvatarId === option.id}
                    onClick={() => {
                      setSelectedAvatarId(option.id);
                      setIsOpen(false);
                      buttonRef.current?.focus();
                    }}
                  >
                    <img
                      src={option.src}
                      alt=""
                      className="avatar-picker-image"
                    />
                  </button>
                ) : (
                  <span className="avatar-picker-option" aria-hidden="true" />
                )}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AvatarPicker;
