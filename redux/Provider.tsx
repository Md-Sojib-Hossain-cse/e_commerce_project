"use client"

import { Provider } from "react-redux"
import { PersistGate } from "redux-persist/integration/react"
import { AuthInitializer } from "@/components/custom/shared/auth/AuthInitializer"
import { persistor, store } from "./store"

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AuthInitializer>{children}</AuthInitializer>
      </PersistGate>
    </Provider>
  )
}
