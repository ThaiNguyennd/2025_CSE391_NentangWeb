export default function ItemComponent({ children, lable = "" }) {
  return (
    <div className="flex  mt-5 items-center">
      <p className="text-black font-medium w-[20%]">{lable}</p>
      {children}
    </div>
  );
}
