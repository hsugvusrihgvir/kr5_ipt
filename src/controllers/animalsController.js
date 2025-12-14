const { animals, getNextId } = require("../data/animals");

// GET
function getAnimals(req, res) {
    const { species, search } = req.query;

    let result = animals;

    // по виду
    if (species) {
        result = result.filter(
            (animal) => animal.species.toLowerCase() === species.toLowerCase()
        );
    }

    // поиск
    if (search) {
        const q = search.toLowerCase();
        result = result.filter(
            (animal) =>
                animal.name.toLowerCase().includes(q) ||
                animal.description.toLowerCase().includes(q)
        );
    }

    res.json(result);
}

// GET одна
function getAnimalById(req, res) {
    const id = Number(req.params.id);
    const animal = animals.find((a) => a.id === id);

    if (!animal) {
        return res.status(404).json({ error: "Animal not found" });
    }

    res.json(animal);
}

// POST
function createAnimal(req, res) {
    const { name, species, age, description, imageUrl, isFavorite } = req.body; // body

    if (!name || !species) {
        return res.status(400).json({ error: "name и species обязательны" });
    }

    const newAnimal = {
        id: getNextId(),
        name,
        species,
        age: age ? Number(age) : null,
        description: description || "",
        imageUrl: imageUrl || "",
        isFavorite: Boolean(isFavorite)
    };

    animals.push(newAnimal);

    res.status(201).json(newAnimal);
}

// POST картинка
function createAnimalUpload(req, res) {
    const { name, species, age, description, isFavorite } = req.body;

    if (!name || !species) {
        return res.status(400).json({ error: "name и species обязательны" });
    }

    // путь к картинке
    const imageUrl = req.file ? `/images/${req.file.filename}` : "";

    const fav =
        isFavorite === true ||
        isFavorite === "true" ||
        isFavorite === "1" ||
        isFavorite === 1 ||
        isFavorite === "on";

    const newAnimal = {
        id: getNextId(),
        name,
        species,
        age: age ? Number(age) : null,
        description: description || "",
        imageUrl,
        isFavorite: Boolean(fav)
    };

    animals.push(newAnimal);

    res.status(201).json(newAnimal);
}


module.exports = {
    getAnimals,
    getAnimalById,
    createAnimal,
    createAnimalUpload
};
