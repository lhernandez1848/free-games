type ScrollGalleryProps = {
  title: string;
  thumbnail: string;
};

export default function ScrollGallery({ data }: { data: ScrollGalleryProps[] }) {
  return (
    <div className="w-full h-96 overflow-x-auto overflow-y-hidden whitespace-nowrap">
      {data.map((element, index) => {
        return <div className="w-64 h-full inline-flex justify-center items-center" key={"scroll-gallery-element-" + index}>
          <div className="w-full h-full flex justify-between gap-4">
            <img className="w-full h-full object-cover rounded-2xl" src={element.thumbnail} alt={element.title} />
            <h2 className="text-2xl font-bold text-gray-300">{element.title}</h2>
          </div>
        </div>
      })}
    </div>
  );
}