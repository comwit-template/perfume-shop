"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * 하이드레이션이 끝났는지. 장바구니처럼 브라우저에만 있는 값은 머리글이 먼저 읽어 두면 본문이 하이드레이션할 때
 * 서버가 그린 화면과 어긋나므로, 끝난 뒤에 그린다.
 */
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
