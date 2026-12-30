import { Metadata } from "next"
import ClientHome from "../../components/custom/home/clientHome/ClientHome"

export const metadata: Metadata = {
  title: "Home | CCL E-commerce",
  description: "Welcome to CCL E-commerce",
}

const page = () => {
  return (
    <main className="px-2 pt-4 md:px-4 lg:px-6">
      <ClientHome />
    </main>
  )
}

export default page
