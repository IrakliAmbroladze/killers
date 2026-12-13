import { MdEdit } from "react-icons/md";
export const ProductField = ({
  sku,
  name,
  handleEditBtnClick,
}: {
  sku: string;
  name: string;
  handleEditBtnClick: () => void;
}) => {
  return (
    <div className="justify-self-start min-w-0 w-full flex justify-between">
      <p className="overflow-auto text-sm">
        {sku}: {name}
      </p>
      <button className="cursor-pointer" onClick={handleEditBtnClick}>
        <MdEdit />
      </button>
    </div>
  );
};
