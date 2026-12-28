export default function CategorySidebarFallback() {
  return (
    <aside className="hidden md:col-span-3 md:block lg:col-span-2">
      <div className="h-44 overflow-hidden rounded-lg border sm:h-56 md:h-64 lg:h-80 xl:h-96">
        {/* Header */}
        <div className="border-b bg-black px-3 py-4">
          <div className="h-5 w-24 animate-pulse rounded bg-gray-200" />
        </div>

        {/* Category list */}
        <div className="divide-y">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between px-3 py-3"
            >
              <div
                className="h-3.5 animate-pulse rounded bg-gray-200"
                style={{
                  width: `${65 + (index % 3) * 10}%`,
                }}
              />

              <div className="h-4 w-4 animate-pulse rounded bg-gray-200" />
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
