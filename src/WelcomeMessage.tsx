import React from "react";

type Props = {
  userName: string;
  uncompletedCount: number;
};

const WelcomeMessage = (props: Props) => {
  const currentTime = new Date();
  const greeting =
    currentTime.getHours() < 12 ? "おはようございます" : "こんにちは";

  return (
    <div className="welcome-message">
      {greeting}、{props.userName}さん。
      <span>
        現在の未完了タスクは<strong>{props.uncompletedCount}</strong>個です。
      </span>
    </div>
  );
};

export default WelcomeMessage;
