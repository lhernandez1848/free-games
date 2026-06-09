type ListProps = {
  thumbnail: string;
  title: string;
  description: string;
  platform: string;
}

export default function List({ data }: { data: ListProps[] }) {
  return (
    <div className="w-full h-full p-4 flex items-center justify-center">
      <ul className="w-full divide-y divide-default divede-gray-100/50">
        {data.map((element, index) => {
          return <li className="py-3 first:pt-0 last:pb-0 sm:pb-4" key={"list-item-" + index}>
            <div className="flex justify-between space-x-4 rtl:space-x-reverse">
              <div className="shrink-0">
                <img className="size-15 rounded-lg" src={element.thumbnail} alt={element.title} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-heading truncate text-gray-100">
                  {element.title}
                </p>
                <p className="text-sm text-body truncate text-gray-300">
                  {element.platform}
                </p>
              </div>
              <div className="inline-flex items-center text-base font-semibold text-heading">
                <button className="px-3 py-1 bg-gray-100/8 bg-clip-padding backdrop-filter backdrop-blur-lg rounded-lg shadow-xl border border-t-3 border-gray-100/20">
                  View
                </button>
              </div>
            </div>
          </li>
        })}
      </ul>
    </div>
  );
}