import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";
import Mision from "./myComponents/Mision";
import { Input } from "@/components/ui/input";
import { useState, useEffect, useMemo, useReducer } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import misionsReducer from "./reducers/misionsReducer";

function App() {
  const [misionTitle, setMisionTitle] = useState("");
  const [misionsDisplay, setMisionsDisplay] = useState("all");
  // states for dialog
  const [selectedMision, setSelectedMision] = useState(null);
  const [dialogType, setDialogType] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [updatedMision, setUpdatedMision] = useState({
    title: "",
    desc: "",
  });
  const [misionsList, dispatch] = useReducer(misionsReducer, []);

  useEffect(() => {
    dispatch({ type: "get" });
  }, []);

  const displayedMisions = useMemo(() => {
    if (misionsDisplay === "all") {
      return misionsList;
    } else if (misionsDisplay === "done") {
      return misionsList.filter((m) => m.isCompleted);
    } else if (misionsDisplay === "notdone") {
      return misionsList.filter((m) => !m.isCompleted);
    }
  }, [misionsDisplay, misionsList]);

  function handleAddMision() {
    dispatch({ type: "added", payload: { newTitle: misionTitle } });
    setMisionTitle("");
    toast.success("Mision has been added successfully");
  }
  function handleClickCheck(id) {
    dispatch({
      type: "checked",
      payload: { id: id },
    });
    misionsList.find((m) => m.id === id).isCompleted
      ? toast.success("Mision has been unchecked")
      : toast.success("Mision has been checked");
  }
  function handleClickDelete() {
    dispatch({
      type: "deleted",
      payload: { id: selectedMision.id },
    });
    toast.success("Mision has been deleted");
  }

  function handleClickUpdate() {
    dispatch({
      type: "updated",
      payload: { id: selectedMision.id, updatedMision: updatedMision },
    });
    toast.success("Mision has been updated");
  }
  return (
    <>
      <Toaster />
      <div className="flex min-h-svh items-center justify-center bg-gray-700">
        <div className="w-[40%] bg-white rounded-2xl flex flex-col px-2 py-4 gap-3">
          <h1 className="text-gray-800 text-4xl font-bold mx-auto">
            My Misions
          </h1>
          <hr></hr>
          <ButtonGroup className="mx-auto">
            <Button
              variant={misionsDisplay === "all" ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => {
                setMisionsDisplay("all");
              }}
            >
              All
            </Button>
            <Button
              variant={misionsDisplay === "done" ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => {
                setMisionsDisplay("done");
              }}
            >
              Done
            </Button>
            <Button
              variant={misionsDisplay === "notdone" ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => {
                setMisionsDisplay("notdone");
              }}
            >
              Pending
            </Button>
          </ButtonGroup>

          {/* Misions div */}
          <div className="flex flex-col gap-3 max-h-[60vh] overflow-y-scroll">
            {displayedMisions.map((mision) => {
              return (
                <Mision
                  key={mision.id}
                  mision={mision}
                  onClickCheck={handleClickCheck}
                  onClickDelete={() => {
                    setDialogType("delete");
                    setSelectedMision(mision);
                    setOpenDialog(true);
                  }}
                  onClickUpdate={() => {
                    setUpdatedMision({
                      title: mision.title,
                      desc: mision.desc,
                    });
                    setDialogType("edit");
                    setSelectedMision(mision);
                    setOpenDialog(true);
                  }}
                />
              );
            })}
          </div>
          {/* add mision div */}
          <div className="mt-5 flex gap-2">
            <Input
              type="text"
              placeholder="Add Mision"
              value={misionTitle}
              onChange={(event) => {
                setMisionTitle(event.target.value);
              }}
            />
            <Button
              className="cursor-pointer bg-green-500 w-[20%] border-2 border-green-500 hover:text-green-500 hover:bg-white"
              disabled={!misionTitle}
              onClick={handleAddMision}
            >
              Add
            </Button>
          </div>
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog
        open={openDialog && dialogType === "edit"}
        onOpenChange={setOpenDialog}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mision Update</DialogTitle>
            <DialogDescription>This action cannot be undone.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3">
            <label>Mision Title :</label>
            <Input
              type="text"
              placeholder="Mision title"
              value={updatedMision.title}
              onChange={(event) => {
                setUpdatedMision({
                  ...updatedMision,
                  title: event.target.value,
                });
              }}
            />
            <hr></hr>
            <label>Mision description :</label>
            <Input
              type="text"
              placeholder="Mision description"
              value={updatedMision.desc}
              onChange={(event) => {
                setUpdatedMision({
                  ...updatedMision,
                  desc: event.target.value,
                });
              }}
            />
            <DialogClose asChild>
              <Button
                className="mt-5 bg-blue-500 text-white cursor-pointer"
                onClick={() => {
                  handleClickUpdate();
                  setOpenDialog(false);
                }}
              >
                Update
              </Button>
            </DialogClose>
          </div>

          <DialogClose asChild>
            <Button variant="outline" className="cursor-pointer">
              Cancel
            </Button>
          </DialogClose>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog
        open={openDialog && dialogType === "delete"}
        onOpenChange={setOpenDialog}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your
              mision and remove your data from our servers.
            </DialogDescription>
          </DialogHeader>
          <Button
            className="mt-5 bg-red-500 text-white cursor-pointer"
            onClick={() => {
              handleClickDelete();
              setOpenDialog(false);
            }}
          >
            Yes, Delete
          </Button>
          <DialogClose asChild>
            <Button variant="outline" className="cursor-pointer">
              Cancel
            </Button>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default App;
