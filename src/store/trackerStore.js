import { create } from "zustand";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  query,
  orderBy,
} from "firebase/firestore";
import { format } from "date-fns";
import { db } from "../firebase";
import { isMuayThaiDay } from "../data/schedule";
import { initialAxiomaTasks } from "../data/axioma";

export const todayKey = () => format(new Date(), "yyyy-MM-dd");

const priorityRank = { high: 0, medium: 1, low: 2 };
const laneRank = { must: 0, quick: 1, later: 2 };

const sortAxiomaTasks = (tasks) =>
  [...tasks].sort((a, b) => {
    const laneDiff = (laneRank[a.lane] ?? 9) - (laneRank[b.lane] ?? 9);
    if (laneDiff) return laneDiff;

    const priorityDiff =
      (priorityRank[a.priority] ?? 9) - (priorityRank[b.priority] ?? 9);
    if (priorityDiff) return priorityDiff;

    return a.title.localeCompare(b.title);
  });

const upsertDayState = (state, day) => {
  const others = state.days.filter((existing) => existing.date !== day.date);
  return {
    currentDay: day,
    days: [...others, day].sort((a, b) => a.date.localeCompare(b.date)),
  };
};

const createDefaultTodos = (date) => {
  const dayDate = new Date(`${date}T12:00:00`);
  const todos = [
    {
      id: `${date}-school-check`,
      text: "Handle school responsibilities before comfort",
      done: false,
    },
    {
      id: `${date}-axioma-priority`,
      text: "Move one real Axioma priority forward",
      done: false,
    },
    {
      id: `${date}-no-soda`,
      text: "No soda/junk after school",
      done: false,
    },
  ];

  if (isMuayThaiDay(dayDate)) {
    todos.push({
      id: `${date}-muay-thai-gear`,
      text: "Pack Muay Thai gear and water",
      done: false,
    });
  }

  return todos;
};

const createEmptyDay = (date = todayKey()) => ({
  date,
  morning: {
    sleepHours: "",
    sleepQuality: 6,
    sleepIssue: "no",
    morningMood: "steady",
    plan: "School first. Protect the Axioma priority. No soda after school.",
    axiomaPriority: "Pick one content or translation QA block and finish it.",
  },
  evening: {
    energy: 6,
    energyIssue: "no",
    focus: 5,
    focusIssue: "little",
    discipline: 5,
    disciplineIssue: "little",
    foodQuality: 5,
    sodaJunk: "little",
    waterGlasses: 4,
    eveningMood: "steady",
    notes: "",
  },
  todos: createDefaultTodos(date),
  updatedAt: new Date().toISOString(),
});

const normalizeDay = (day) => {
  const base = createEmptyDay(day?.date || todayKey());

  return {
    ...base,
    ...day,
    morning: {
      ...base.morning,
      ...(day?.morning || {}),
    },
    evening: {
      ...base.evening,
      ...(day?.evening || {}),
    },
    todos: day?.todos?.length ? day.todos : base.todos,
  };
};

const defaultProfile = {
  displayName: "Brother",
  goal: "Become disciplined without lying to myself.",
  school: "09:00-17:15",
  training: "Muay Thai Tuesday, Thursday, Saturday 17:30-20:00",
};

export const useTrackerStore = create((set, get) => ({
  days: [],
  currentDay: createEmptyDay(),
  axiomaTasks: initialAxiomaTasks,
  muayThaiLogs: [],
  profile: defaultProfile,
  loading: false,
  error: "",

  loadAll: async (uid) => {
    if (!db || !uid) return;

    set({ loading: true, error: "" });

    try {
      const daysRef = collection(db, "users", uid, "days");
      const daysSnap = await getDocs(query(daysRef, orderBy("date", "asc")));
      const days = daysSnap.docs.map((dayDoc) => normalizeDay(dayDoc.data()));

      const axiomaRef = collection(db, "users", uid, "axiomaTasks");
      const axiomaSnap = await getDocs(axiomaRef);
      let axiomaTasks = axiomaSnap.docs.map((taskDoc) => ({
        id: taskDoc.id,
        ...taskDoc.data(),
      }));

      if (axiomaTasks.length === 0) {
        axiomaTasks = initialAxiomaTasks;
        await Promise.all(
          initialAxiomaTasks.map((task) =>
            setDoc(doc(db, "users", uid, "axiomaTasks", task.id), task)
          )
        );
      }

      const mtRef = collection(db, "users", uid, "muayThaiLogs");
      const mtSnap = await getDocs(query(mtRef, orderBy("date", "asc")));
      const muayThaiLogs = mtSnap.docs.map((logDoc) => logDoc.data());

      const profileSnap = await getDoc(doc(db, "users", uid, "profile", "main"));
      const profile = profileSnap.exists()
        ? { ...defaultProfile, ...profileSnap.data() }
        : defaultProfile;

      const today = todayKey();
      const existingToday = days.find((day) => day.date === today);

      set({
        days,
        axiomaTasks: sortAxiomaTasks(axiomaTasks),
        muayThaiLogs,
        profile,
        currentDay: existingToday || createEmptyDay(today),
        loading: false,
      });
    } catch (error) {
      set({
        error: error.message || "Could not load tracker data.",
        loading: false,
      });
    }
  },

  updateMorning: (patch) => {
    set((state) => ({
      currentDay: {
        ...state.currentDay,
        morning: { ...state.currentDay.morning, ...patch },
        updatedAt: new Date().toISOString(),
      },
    }));
  },

  updateEvening: (patch) => {
    set((state) => ({
      currentDay: {
        ...state.currentDay,
        evening: { ...state.currentDay.evening, ...patch },
        updatedAt: new Date().toISOString(),
      },
    }));
  },

  addTodo: (text) => {
    if (!text.trim()) return;

    set((state) => ({
      currentDay: {
        ...state.currentDay,
        todos: [
          ...state.currentDay.todos,
          {
            id: crypto.randomUUID(),
            text: text.trim(),
            done: false,
          },
        ],
        updatedAt: new Date().toISOString(),
      },
    }));
  },

  toggleTodo: (id) => {
    set((state) => ({
      currentDay: {
        ...state.currentDay,
        todos: state.currentDay.todos.map((todo) =>
          todo.id === id ? { ...todo, done: !todo.done } : todo
        ),
        updatedAt: new Date().toISOString(),
      },
    }));
  },

  deleteTodo: (id) => {
    set((state) => ({
      currentDay: {
        ...state.currentDay,
        todos: state.currentDay.todos.filter((todo) => todo.id !== id),
        updatedAt: new Date().toISOString(),
      },
    }));
  },

  saveDay: async (uid) => {
    const day = normalizeDay({
      ...get().currentDay,
      updatedAt: new Date().toISOString(),
    });

    if (!db || uid === "preview-user") {
      set((state) => upsertDayState(state, day));
      return;
    }

    await setDoc(doc(db, "users", uid, "days", day.date), day);

    set((state) => upsertDayState(state, day));
  },

  addAxiomaTask: async (uid, task) => {
    if (!uid || !task.title?.trim()) return;

    const id = crypto.randomUUID();
    const fullTask = {
      id,
      title: task.title.trim(),
      lane: task.lane || "must",
      type: task.type || "Content QA",
      priority: task.priority || "high",
      status: task.status || "todo",
      deadline: task.deadline || "",
      notes: task.notes || "",
      createdAt: new Date().toISOString(),
    };

    if (db && uid !== "preview-user") {
      await setDoc(doc(db, "users", uid, "axiomaTasks", id), fullTask);
    }

    set((state) => ({
      axiomaTasks: sortAxiomaTasks([...state.axiomaTasks, fullTask]),
    }));
  },

  updateAxiomaTask: async (uid, id, patch) => {
    if (!uid) return;

    const task = get().axiomaTasks.find((item) => item.id === id);
    if (!task) return;

    const next = { ...task, ...patch, updatedAt: new Date().toISOString() };
    if (db && uid !== "preview-user") {
      await setDoc(doc(db, "users", uid, "axiomaTasks", id), next);
    }

    set((state) => ({
      axiomaTasks: sortAxiomaTasks(
        state.axiomaTasks.map((item) => (item.id === id ? next : item))
      ),
    }));
  },

  deleteAxiomaTask: async (uid, id) => {
    if (!uid) return;

    if (db && uid !== "preview-user") {
      await deleteDoc(doc(db, "users", uid, "axiomaTasks", id));
    }

    set((state) => ({
      axiomaTasks: state.axiomaTasks.filter((task) => task.id !== id),
    }));
  },

  addMuayThaiLog: async (uid, log) => {
    if (!uid || !log.date) return;

    const fullLog = {
      date: log.date,
      effort: Number(log.effort),
      technique: Number(log.technique),
      conditioning: Number(log.conditioning),
      recovery: Number(log.recovery),
      notes: log.notes || "",
      updatedAt: new Date().toISOString(),
    };

    if (db && uid !== "preview-user") {
      await setDoc(doc(db, "users", uid, "muayThaiLogs", log.date), fullLog);
    }

    set((state) => {
      const others = state.muayThaiLogs.filter((existing) => existing.date !== log.date);
      return {
        muayThaiLogs: [...others, fullLog].sort((a, b) =>
          a.date.localeCompare(b.date)
        ),
      };
    });
  },

  updateProfile: async (uid, profile) => {
    if (!uid) return;

    const next = { ...defaultProfile, ...profile };
    if (db && uid !== "preview-user") {
      await setDoc(doc(db, "users", uid, "profile", "main"), next);
    }
    set({ profile: next });
  },
}));
