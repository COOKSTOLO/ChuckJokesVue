const { createApp } = Vue;

createApp({
  data() {
    return {
      categoriaSeleccionada: "",
      jokes: [
        {
          id: 1,
          chiste:
            "Chuck Norris puede dividir entre cero.",
          categoria: "Matemáticas",
          rating: 5,
          fecha: "2024-01-15",
          likes: 42,
          liked: false,
        },
        {
          id: 2,
          chiste:
            "Chuck Norris compiló 'Hello World' y el mundo dijo hola.",
          categoria: "Programación",
          rating: 5,
          fecha: "2024-01-20",
          likes: 87,
          liked: false,
        },
        {
          id: 3,
          chiste:
            "Chuck Norris no busca en Google. Google lo busca a él.",
          categoria: "Tecnología",
          rating: 4,
          fecha: "2024-02-03",
          likes: 65,
          liked: false,
        },
        {
          id: 4,
          chiste:
            "Chuck Norris no hace push-ups, empuja la Tierra hacia abajo.",
          categoria: "Deporte",
          rating: 5,
          fecha: "2024-02-10",
          likes: 99,
          liked: false,
        },
        {
          id: 5,
          chiste:
            "Chuck Norris puede hacer que un programa en JavaScript no tenga bugs.",
          categoria: "Programación",
          rating: 4,
          fecha: "2024-02-18",
          likes: 73,
          liked: false,
        },
        {
          id: 6,
          chiste:
            "Chuck Norris no tiene sombra. La oscuridad le tiene miedo a él.",
          categoria: "General",
          rating: 3,
          fecha: "2024-03-01",
          likes: 34,
          liked: false,
        },
        {
          id: 7,
          chiste:
            "Chuck Norris contó hasta el infinito. Dos veces.",
          categoria: "Matemáticas",
          rating: 5,
          fecha: "2024-03-05",
          likes: 110,
          liked: false,
        },
        {
          id: 8,
          chiste:
            "Chuck Norris no usa control de versiones. Los archivos no se atreven a cambiar sin su permiso.",
          categoria: "Programación",
          rating: 4,
          fecha: "2024-03-12",
          likes: 58,
          liked: false,
        },
        {
          id: 9,
          chiste:
            "Chuck Norris ganó un torneo de ajedrez moviendo solo el rey.",
          categoria: "Deporte",
          rating: 4,
          fecha: "2024-03-20",
          likes: 47,
          liked: false,
        },
        {
          id: 10,
          chiste:
            "Chuck Norris puede instalar XAMPP en un microondas y funciona.",
          categoria: "Tecnología",
          rating: 3,
          fecha: "2024-04-01",
          likes: 29,
          liked: false,
        },
      ],
    };
  },
  computed: {
    categorias() {
      return [...new Set(this.jokes.map((j) => j.categoria))];
    },
    jokesFiltrados() {
      if (!this.categoriaSeleccionada) return this.jokes;
      return this.jokes.filter((j) => j.categoria === this.categoriaSeleccionada);
    },
  },
  methods: {
    toggleLike(joke) {
      joke.liked = !joke.liked;
      joke.likes += joke.liked ? 1 : -1;
    },
  },
}).mount("#app");
