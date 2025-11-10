function misionsReducer(misionsList, action) {
  switch (action.type) {
    case "get": {
      return JSON.parse(localStorage.getItem("todoList")) || [];
    }
    case "added": {
      const newID = misionsList.length
        ? misionsList[misionsList.length - 1].id + 1
        : 1;
      const newMision = {
        id: newID,
        title: action.payload.newTitle,
        desc: "",
        isCompleted: false,
      };
      const newList = [...misionsList, newMision];
      localStorage.setItem("todoList", JSON.stringify(newList));
      return newList;
    }
    case "updated": {
      const newList = misionsList.map((m) =>
        m.id === action.payload.id
          ? {
              ...m,
              title: action.payload.updatedMision.title,
              desc: action.payload.updatedMision.desc,
            }
          : m
      );
      localStorage.setItem("todoList", JSON.stringify(newList));
      return newList;
    }
    case "deleted": {
      const newList = misionsList.filter((m) => {
        if (m.id != action.payload.id) return m;
      });
      localStorage.setItem("todoList", JSON.stringify(newList));
      return newList;
    }
    case "checked": {
      const newList = misionsList.map((m) =>
        m.id === action.payload.id ? { ...m, isCompleted: !m.isCompleted } : m
      );
      localStorage.setItem("todoList", JSON.stringify(newList));
      return newList;
    }
    default: {
      throw Error("Unknown action" + action.type);
    }
  }
}

export default misionsReducer;
