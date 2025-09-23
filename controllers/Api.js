let data = [
  { id: 1, url: "https://google.com", short: "abc123" },
  { id: 2, url: "https://youtube.com", short: "xyz456" },
];


export async function fetchData(req, res) {
  res.json(data);
}

export async function updateData(req, res) {
    const { id } = req.params;
    const update = req.body;
    let updatedItem = null;

    data = data.map((obj) =>
        obj.id === Number(id) ? (updatedItem = { ...obj, ...update }) : obj
    );

    if (!updatedItem) return res.status(404).json({ message: "No Id Found" });
    res.json(updatedItem);
}

export async function fetchSingleData(req, res) {
    const { id } = req.params;
    const item = data.find((obj) => obj.id === Number(id));
    if (!item) return res.status(404).json({ message: "No Id Found" });
    res.json(item);
}

export async function createData(req, res) {
    const newData = req.body;
    data.push(newData);
    res.status(201).json(data);
}

export async function deleteData(req, res) {
    const { id } = req.params;
    const index = data.findIndex((obj) => obj.id === Number(id));
    if (index === -1) return res.status(404).json({ message: "No Id Found" });
    data.splice(index, 1);
    res.json(data);
}
