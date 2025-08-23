import React from "react";

const GoogleIcon = ({
  width = 24,
  height = 24,
}: {
  width?: number;
  height?: number;
}) => {
  //  <!-- Google "G" mark — 24px square, scales with width/height -->
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 262"
      width={width}
      height={height}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M255.68 133.45c0-10.18-.91-19.98-2.6-29.45H130.56v55.8h70.12c-3.03 16.34-12.2 30.18-26.02 39.46v32.77h42.05c24.6-22.67 39-56.1 39-98.58z"
      />
      <path
        fill="#34A853"
        d="M130.56 261.1c35.25 0 64.86-11.64 86.49-31.54l-42.05-32.77c-11.7 7.86-26.7 12.54-44.44 12.54-34.16 0-63.1-23.05-73.45-54.1H14.12v33.98c21.6 42.92 66 71.9 116.44 71.9z"
      />
      <path
        fill="#FBBC05"
        d="M57.1 155.23c-2.74-8.2-4.3-16.94-4.3-26.03 0-9.08 1.56-17.83 4.3-26.02V69.2H14.12C5.1 86.45 0 106.2 0 127.2s5.1 40.75 14.12 58l42.98-30z"
      />
      <path
        fill="#EA4335"
        d="M130.56 50.52c19.17 0 36.48 6.6 50.1 19.54l37.57-37.57C195.36 11.5 165.8 0 130.56 0 80.12 0 35.72 28.98 14.12 71.9L57.1 101.18c10.35-31.05 39.29-54.1 73.45-54.1z"
      />
    </svg>
  );
};

export default GoogleIcon;
