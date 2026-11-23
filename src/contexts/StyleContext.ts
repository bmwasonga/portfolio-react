"use client";

import {createContext} from "react";

export type StyleContextValue = {
  isDark: boolean;
  changeTheme: () => void;
};

const StyleContext = createContext<StyleContextValue>({
  isDark: true,
  changeTheme: () => undefined,
});

export const StyleProvider = StyleContext.Provider;

export default StyleContext;
