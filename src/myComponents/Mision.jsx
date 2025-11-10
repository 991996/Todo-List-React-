import { Check, Trash, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function Mision({ mision, onClickCheck, onClickDelete, onClickUpdate }) {
  return (
    <>
      <div className="flex justify-between items-center bg-blue-800 text-white p-4">
        {/* text */}
        <div className="flex flex-col gap-1">
          <h1
            className={`text-2xl font-bold ${
              mision.isCompleted ? "line-through" : ""
            }`}
          >
            {mision.title}
          </h1>
          <p>{mision.desc}</p>
        </div>
        {/* Buttons */}
        <div className="flex gap-2">
          <Button
            size="icon"
            className={`rounded-full ${
              mision.isCompleted
                ? `bg-green-600 hover:bg-green-600`
                : `bg-white text-green-600 hover:bg-white`
            }  border-2 border-green-600 cursor-pointer`}
            onClick={() => {
              onClickCheck(mision.id);
            }}
          >
            <Check />
          </Button>

          <Button
            size="icon"
            className="rounded-full bg-blue-500 border-2 border-blue-500 hover:bg-white hover:text-blue-500 cursor-pointer"
            onClick={() => {
              onClickUpdate(mision.id);
            }}
          >
            <Pencil />
          </Button>

          <Button
            size="icon"
            className="rounded-full bg-red-600 border-2 border-red-600 hover:bg-white hover:text-red-600 cursor-pointer"
            onClick={() => {
              onClickDelete(mision.id);
            }}
          >
            <Trash />
          </Button>
        </div>
      </div>
    </>
  );
}

export default Mision;
