export const useScrollLock = () => {
  const lockScroll = () => {
    document.body.style.overflow = "hidden";
  };

  const unlockScroll = () => {
    document.body.style.overflow = "auto";
  };

  return {
    lockScroll,
    unlockScroll,
  };
};
