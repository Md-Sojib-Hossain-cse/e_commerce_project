"use client"

import { useAppSelector } from "@/redux/hooks"
import {
  selectAuthInitialized,
  selectAuthLoading,
} from "@/redux/features/auth/authSlice"
import {
  selectCurrentUser,
  selectUserLoading,
} from "@/redux/features/user/userSlice"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useUpdateMeMutation } from "@/redux/features/user/userApi"
import { type FormEvent } from "react"
import { toast } from "sonner"
import Link from "next/link"
import Image from "next/image"

function getProfileErrorMessage(error: unknown) {
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message
  }
  return "Unable to update your profile. Check the information and try again."
}

const DashboardPage = () => {
  const user = useAppSelector(selectCurrentUser)
  const isLoading = useAppSelector(selectAuthLoading)
  const isUserLoading = useAppSelector(selectUserLoading)
  const isInitialized = useAppSelector(selectAuthInitialized)
  const [updateMe, { isLoading: isSaving }] = useUpdateMeMutation()

  const handleProfileUpdate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") ?? "")
    const phone = String(formData.get("phone") ?? "")
    if (name.trim().length < 2) {
      toast.error("Name must be at least 2 characters.")
      return
    }

    try {
      await updateMe({
        name: name.trim(),
        ...(phone.trim() ? { phone: phone.trim() } : {}),
      }).unwrap()
      toast.success("Profile updated successfully.")
    } catch (error) {
      toast.error(getProfileErrorMessage(error))
    }
  }

  if (!isInitialized || isLoading || isUserLoading) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-3xl flex-col gap-4 p-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-32 w-full" />
      </div>
    )
  }

  if (!user || user.role !== "CUSTOMER") {
    return (
      <div className="mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-2xl font-bold">
          {user ? "Customer access required" : "Sign in to access your account"}
        </h1>
        <p className="text-muted-foreground">
          {user
            ? "This account cannot access customer account pages."
            : "Your session could not be restored. Please log in again."}
        </p>
        {!user && (
          <Button render={<Link href="/auth/login" />}>Go to login</Button>
        )}
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">My Account</h1>
        <p className="mt-1 text-muted-foreground">
          Welcome, {user?.name ?? "Customer"}
        </p>
      </div>
      <div className="rounded-md border bg-white p-5">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-4">
            <div>
              <dt className="text-sm text-muted-foreground">Name</dt>
              <dd className="font-medium">{user?.name ?? "-"}</dd>
            </div>
            <div className="relative h-24 w-24 overflow-hidden rounded-xs sm:h-32 sm:w-32 md:h-40 md:w-40">
              <Image
                src={user?.image || "/placeholder-user.png"}
                alt={"User profile"}
                fill
                sizes="(max-width: 640px) 96px, (max-width: 768px) 128px, 160px"
                className="object-cover"
              />
            </div>
          </div>
          <form
            key={`${user?.id ?? "profile"}:${user?.updatedAt ?? ""}`}
            onSubmit={handleProfileUpdate}
            className="space-y-4 rounded-md border bg-white p-5"
          >
            <h2 className="text-lg font-semibold">Edit profile</h2>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Name</span>
              <Input
                name="name"
                defaultValue={user?.name ?? ""}
                minLength={2}
                maxLength={50}
                required
              />
            </label>
            <label className="block space-y-1">
              <span className="text-sm font-medium">Phone</span>
              <Input
                name="phone"
                defaultValue={user?.phone ?? ""}
                placeholder="Optional"
              />
            </label>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save profile"}
            </Button>
          </form>
          <div>
            <dt className="text-sm text-muted-foreground">Email</dt>
            <dd className="font-medium">{user?.email ?? "-"}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Phone</dt>
            <dd className="font-medium">{user?.phone ?? "-"}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Account status</dt>
            <dd className="font-medium">{user?.status ?? "-"}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}

export default DashboardPage
