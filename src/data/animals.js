let animals = [
    {
        id: 1,
        name: "Чипсик",
        species: "cat",
        age: 2,
        description: "чипсик лэйсс.",
        imageUrl: "/images/1.jpg",
        isFavorite: true
    },
    {
        id: 2,
        name: "Мурка",
        species: "cow",
        age: 4,
        description: "в архивных сапогах с авито",
        imageUrl: "/images/2.jpg",
        isFavorite: false
    },
    {
        id: 3,
        name: "Клубника",
        species: "dog",
        age: 1,
        description: "любит клубнику",
        imageUrl: "/images/3.jpg",
        isFavorite: false
    },
    {
        id: 4,
        name: "Боб",
        species: "dog",
        age: 11,
        description: "добрый",
        imageUrl: "/images/4.jpg",
        isFavorite: false
    }
];

function getNextId() {
    if (animals.length === 0) return 1;
    return Math.max(...animals.map((a) => a.id)) + 1;
}

module.exports = {
    animals,
    getNextId
};
