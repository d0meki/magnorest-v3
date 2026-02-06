import { createRouter, createWebHashHistory } from "vue-router";
import AppLayout from "./Layout/AppLayout.vue";

const routes = [
  {
    path: "/",
    name: "app",
    component: AppLayout,
    children: [
      {
        path: "/",
        name: "turnos",
        component: () => import("./pages/magnorestv2/Turnos.vue"),
      },
      {
        path: "catalogo",
        name: "catalogo",
        component: () => import("./pages/magnorestv2/Catalogo.vue"),
      },
      /* {
        path: "factura",
        name: "factura",
        component: () => import("./components/Factura.vue"),
      }, */
      /* {
        path: "QRGenerator",
        name: "QRGenerator",
        component: () => import("./components/QRGenerator.vue"),
      }, */
      {
        path: "listsales",
        name: "listsales",
        component: () => import("./pages/magnorestv2/ListSales.vue"),
      },
      {
        path: "list_turns",
        name: "list_turns",
        component: () => import("./pages/magnorestv2/ListTurns.vue"),
      },
      /*  {
        path: "inventarios",
        name: "inventarios",
        component: () => import("./pages/InventariosPage.vue"),
      }, */
      /*  {
        path: "typescript-test",
        name: "typescript-test",
        component: () => import("./pages/TypeScriptTest.vue"),
      },
      {
        path: "hola-mundo",
        name: "hola-mundo",
        component: () => import("./pages/Indesicion.vue"),
      }, */
    ],
  },
  {
    path: "/login",
    name: "login",
    component: () => import("./pages/Login.vue"),
  },
  {
    path: "/landing",
    name: "landing",
    component: () => import("./pages/LandingDemo.vue"),
  },
  {
    path: "/error",
    name: "error",
    component: () => import("./pages/Error.vue"),
  },
  {
    path: "/notfound",
    name: "notfound",
    component: () => import("./pages/NotFound.vue"),
  },
  {
    path: "/access",
    name: "access",
    component: () => import("./pages/Access.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  window.scrollTo(0, 0);

  const publicPages = ["/login", "/landing", "/error", "/notfound", "/access"];
  const authRequired = !publicPages.includes(to.path);
  const loggedIn = localStorage.getItem("User");

  // Si el usuario está autenticado e intenta acceder al login, redirigir al home
  if (to.path === "/login" && loggedIn) {
    return next("/");
  }

  // Si la ruta requiere autenticación y el usuario no está autenticado, redirigir al login
  if (authRequired && !loggedIn) {
    return next("/login");
  }

  next();
});

export default router;
