import { useEffect, useMemo, useState } from "react";
import logo from "./assets/rentmystuff-logo.png";
import indicators from "./assets/key-indicators.png";

type IconName =
  | "arrow"
  | "calendar"
  | "camera"
  | "chevron"
  | "heart"
  | "home"
  | "leaf"
  | "map"
  | "menu"
  | "search"
  | "shield"
  | "spark"
  | "star"
  | "tools"
  | "user";

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    camera: (
      <>
        <path d="M14.5 4 16 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-3z" />
        <circle cx="12" cy="13" r="3" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
    ),
    home: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v10h14V10M9 20v-6h6v6" />
      </>
    ),
    leaf: (
      <>
        <path d="M20 4c-7.5 0-13 3.5-13 9a5 5 0 0 0 5 5c5.5 0 8-6 8-14Z" />
        <path d="M4 21c2-5 6-8 12-11" />
      </>
    ),
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" />
        <path d="M9 3v15M15 6v15" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    spark: (
      <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Zm7 11 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14ZM5 15l.8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15Z" />
    ),
    star: <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2l-5-4.9 6.9-1z" />,
    tools: (
      <>
        <path d="m14.7 6.3 3-3a4.2 4.2 0 0 1-5.3 5.3L5 16l3 3 7.4-7.4a4.2 4.2 0 0 1 5.3-5.3l-3 3z" />
        <path d="m5 3 4 4-2 2-4-4zM15 15l6 6" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const categories = [
  { name: "All items", icon: "spark" as IconName },
  { name: "DIY & tools", icon: "tools" as IconName },
  { name: "Home", icon: "home" as IconName },
  { name: "Outdoors", icon: "leaf" as IconName },
  { name: "Electronics", icon: "camera" as IconName },
  { name: "Travel", icon: "map" as IconName },
];

const items = [
  {
    id: 1,
    name: "Cordless drill set",
    category: "DIY & tools",
    price: 9,
    distance: "0.4 km",
    rating: 4.9,
    reviews: 42,
    owner: "Lucas",
    deposit: 45,
    image:
      "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=900&q=85",
    tag: "Popular",
  },
  {
    id: 2,
    name: "Fujifilm mirrorless camera",
    category: "Electronics",
    price: 18,
    distance: "0.8 km",
    rating: 5.0,
    reviews: 21,
    owner: "Inès",
    deposit: 120,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
    tag: "Top rated",
  },
  {
    id: 3,
    name: "4-person camping tent",
    category: "Outdoors",
    price: 12,
    distance: "1.2 km",
    rating: 4.8,
    reviews: 35,
    owner: "Noah",
    deposit: 60,
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=85",
    tag: "Available now",
  },
  {
    id: 4,
    name: "Cabin suitcase",
    category: "Travel",
    price: 8,
    distance: "0.6 km",
    rating: 4.9,
    reviews: 18,
    owner: "Emma",
    deposit: 50,
    image:
      "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=900&q=85",
    tag: "New nearby",
  },
  {
    id: 5,
    name: "HD mini projector",
    category: "Electronics",
    price: 15,
    distance: "1.5 km",
    rating: 4.7,
    reviews: 27,
    owner: "Hugo",
    deposit: 80,
    image:
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=900&q=85",
    tag: "Weekend pick",
  },
  {
    id: 6,
    name: "Garden tool kit",
    category: "Home",
    price: 7,
    distance: "0.9 km",
    rating: 4.9,
    reviews: 31,
    owner: "Léa",
    deposit: 35,
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=85",
    tag: "Eco favorite",
  },
];

type RentalItem = (typeof items)[number];

function ItemCard({
  item,
  isFavorite,
  onToggleFavorite,
  onRent,
}: {
  item: RentalItem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onRent: () => void;
}) {
  return (
    <article className="group rounded-[26px] border border-[#dfe8e2] bg-[#fbfcf9] p-2.5 transition hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(20,57,48,.11)]">
      <div className="relative h-[235px] overflow-hidden rounded-[20px]">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-extrabold text-[#0c675c] shadow-sm">
          {item.tag}
        </span>
        <button
          onClick={onToggleFavorite}
          className="absolute right-3 top-3 rounded-full bg-white/95 p-2.5 shadow-sm"
          aria-label={isFavorite ? `Remove ${item.name} from favorites` : `Save ${item.name}`}
        >
          <Icon
            name="heart"
            size={18}
            className={isFavorite ? "fill-[#eb6b19] text-[#eb6b19]" : "text-[#173b34]"}
          />
        </button>
      </div>
      <div className="px-2 pb-3 pt-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-lg font-extrabold tracking-[-.02em]">{item.name}</p>
            <p className="mt-1 text-sm text-[#72847f]">
              Hosted by {item.owner} · {item.distance}
            </p>
          </div>
          <p className="shrink-0 text-right text-lg font-black">
            €{item.price}
            <span className="block text-[11px] font-semibold text-[#72847f]">/ day</span>
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[#dfe8e2] pt-3">
          <span className="flex items-center gap-1.5 text-xs font-bold">
            <Icon name="star" size={14} className="fill-[#f1a13a] text-[#f1a13a]" />
            {item.rating} <span className="font-medium text-[#7b8c87]">({item.reviews})</span>
          </span>
          <span className="flex items-center gap-1.5 text-xs font-bold text-[#0c675c]">
            <Icon name="shield" size={15} /> €{item.deposit} deposit
          </span>
        </div>
        <button
          onClick={onRent}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0c675c] px-4 py-3 text-sm font-extrabold text-white hover:bg-[#09584f]"
        >
          Check availability <Icon name="arrow" size={17} />
        </button>
      </div>
    </article>
  );
}

function PageHeader({ onBack }: { onBack: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#dfe6e1] bg-[#fbfcf7]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-5 lg:px-8">
        <button onClick={onBack} aria-label="Back to home">
          <img src={logo} alt="RentMyStuff" className="h-12 w-[145px] object-contain object-left" />
        </button>
        <button
          onClick={onBack}
          className="rounded-full border border-[#d8e2dc] bg-white px-4 py-2.5 text-sm font-bold"
        >
          Back home
        </button>
      </div>
    </header>
  );
}

function FavoritesPage({
  favorites,
  onBack,
  onToggleFavorite,
  onRent,
}: {
  favorites: number[];
  onBack: () => void;
  onToggleFavorite: (id: number) => void;
  onRent: (item: RentalItem) => void;
}) {
  const favoriteItems = items.filter((item) => favorites.includes(item.id));

  return (
    <div className="min-h-screen bg-[#f6f8f3] text-[#10231f]">
      <PageHeader onBack={onBack} />
      <main className="mx-auto max-w-[1180px] px-5 py-12 lg:px-8 lg:py-16">
        <p className="eyebrow">Your shortlist</p>
        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-[42px] font-black leading-tight tracking-[-.045em] sm:text-[56px]">
              Favorites
            </h1>
            <p className="mt-3 text-[#647a73]">
              Keep the best finds close and book when the time is right.
            </p>
          </div>
          <p className="text-sm font-bold text-[#0c675c]">
            {favoriteItems.length} saved {favoriteItems.length === 1 ? "item" : "items"}
          </p>
        </div>

        {favoriteItems.length ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                isFavorite
                onToggleFavorite={() => onToggleFavorite(item.id)}
                onRent={() => onRent(item)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[30px] border border-[#dfe8e2] bg-white px-6 py-16 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fff0e5] text-[#eb6b19]">
              <Icon name="heart" size={28} />
            </span>
            <h2 className="mt-5 text-2xl font-black">Your favorites are waiting to be found.</h2>
            <p className="mx-auto mt-2 max-w-md text-[#647a73]">
              Save items with the heart icon and they will appear here.
            </p>
            <button
              onClick={onBack}
              className="mt-6 rounded-full bg-[#0c675c] px-6 py-3 text-sm font-extrabold text-white"
            >
              Explore nearby items
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

const activeRentals = [
  {
    id: 1,
    role: "renter" as const,
    item: items[1],
    person: "Inès",
    personLabel: "Owner",
    dates: "May 20–23",
    nextStep: "Return by May 23 at 18:00",
    status: "In progress",
    progress: 64,
  },
  {
    id: 2,
    role: "owner" as const,
    item: items[0],
    person: "Thomas",
    personLabel: "Renter",
    dates: "May 21–24",
    nextStep: "Expected back May 24 at 19:00",
    status: "In progress",
    progress: 38,
  },
];

type ActiveRental = (typeof activeRentals)[number];

function CurrentRentalsPage({
  onBack,
  onMessage,
  onDetails,
  onHelp,
}: {
  onBack: () => void;
  onMessage: (rental: ActiveRental) => void;
  onDetails: (rental: ActiveRental) => void;
  onHelp: (rental: ActiveRental) => void;
}) {
  const [activeRole, setActiveRole] = useState<"all" | "renter" | "owner">("all");
  const filteredRentals = activeRentals.filter(
    (rental) => activeRole === "all" || rental.role === activeRole,
  );

  return (
    <div className="min-h-screen bg-[#f6f8f3] text-[#10231f]">
      <PageHeader onBack={onBack} />
      <main className="mx-auto max-w-[1180px] px-5 py-12 lg:px-8 lg:py-16">
        <p className="eyebrow">Your activity</p>
        <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-[42px] font-black leading-tight tracking-[-.045em] sm:text-[56px]">
              Current rentals
            </h1>
            <p className="mt-3 max-w-[650px] text-[#647a73]">
              Follow every active rental, whether you are borrowing an item or lending one out.
            </p>
          </div>
          <span className="self-start rounded-full bg-[#e4f0e9] px-4 py-2 text-sm font-extrabold text-[#0c675c] sm:self-auto">
            {activeRentals.length} active
          </span>
        </div>

        <div className="mt-9 inline-flex max-w-full gap-1 overflow-x-auto rounded-2xl border border-[#dce5df] bg-white p-1.5">
          {[
            { id: "all" as const, label: "All rentals" },
            { id: "renter" as const, label: "I'm renting" },
            { id: "owner" as const, label: "I'm lending" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveRole(tab.id)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-extrabold ${
                activeRole === tab.id
                  ? "bg-[#0c675c] text-white"
                  : "text-[#5e726b] hover:bg-[#edf3ee]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-7 space-y-5">
          {filteredRentals.map((rental) => (
            <article
              key={rental.id}
              className="overflow-hidden rounded-[28px] border border-[#dce5df] bg-white shadow-[0_14px_40px_rgba(18,60,53,.06)]"
            >
              <div className="grid md:grid-cols-[230px_minmax(0,1fr)]">
                <div className="relative min-h-[210px]">
                  <img
                    src={rental.item.image}
                    alt={rental.item.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span
                    className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[11px] font-extrabold shadow-sm ${
                      rental.role === "renter"
                        ? "bg-[#fff0e5] text-[#c9530c]"
                        : "bg-[#e4f0e9] text-[#0c675c]"
                    }`}
                  >
                    {rental.role === "renter" ? "You're renting" : "You're the owner"}
                  </span>
                </div>
                <div className="p-5 sm:p-7">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#42a878]" />
                        <span className="text-xs font-extrabold uppercase tracking-[.13em] text-[#0c675c]">
                          {rental.status}
                        </span>
                      </div>
                      <h2 className="mt-2 text-2xl font-black">{rental.item.name}</h2>
                      <p className="mt-1 text-sm text-[#647a73]">
                        {rental.personLabel}:{" "}
                        <span className="font-bold text-[#10231f]">{rental.person}</span>
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#f3f7f3] px-4 py-3 sm:text-right">
                      <p className="text-xs font-bold text-[#7a8c86]">Rental period</p>
                      <p className="mt-1 flex items-center gap-2 text-sm font-black sm:justify-end">
                        <Icon name="calendar" size={16} className="text-[#0c675c]" />
                        {rental.dates}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="mb-2 flex justify-between text-xs font-bold">
                      <span className="text-[#647a73]">Rental timeline</span>
                      <span className="text-[#0c675c]">{rental.progress}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#e3ebe5]">
                      <div
                        className="h-full rounded-full bg-[#0c675c]"
                        style={{ width: `${rental.progress}%` }}
                      />
                    </div>
                    <p className="mt-3 text-sm font-bold text-[#435f57]">{rental.nextStep}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-[#e3e9e5] pt-5">
                    <button
                      onClick={() => onMessage(rental)}
                      className="rounded-full bg-[#0c675c] px-5 py-2.5 text-sm font-extrabold text-white"
                    >
                      Message {rental.person}
                    </button>
                    <button
                      onClick={() => onDetails(rental)}
                      className="rounded-full border border-[#d5e0da] bg-white px-5 py-2.5 text-sm font-extrabold"
                    >
                      View rental details
                    </button>
                    <button
                      onClick={() => onHelp(rental)}
                      className="flex items-center gap-2 rounded-full px-3 py-2.5 text-sm font-bold text-[#647a73]"
                    >
                      <Icon name="shield" size={16} /> Get help
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#d6e4dc] bg-[#edf5f0] p-4 text-sm leading-6 text-[#527069]">
          <Icon name="shield" size={20} className="mt-0.5 shrink-0 text-[#0c675c]" />
          <p>
            Need help with a return, deposit, or damage? RentMyStuff customer support reviews each
            case individually and keeps both owners and renters informed.
          </p>
        </div>
      </main>
    </div>
  );
}

function ConversationPage({ rental, onBack }: { rental: ActiveRental; onBack: () => void }) {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<
    Array<{ id: number; from: "me" | "them"; text: string; time: string }>
  >([
    {
      id: 1,
      from: "them" as const,
      text:
        rental.role === "renter"
          ? `Hi! I hope everything is going well with the ${rental.item.name.toLowerCase()}.`
          : `Hi! I picked up the ${rental.item.name.toLowerCase()} safely. Thank you!`,
      time: "10:24",
    },
    {
      id: 2,
      from: "me" as const,
      text:
        rental.role === "renter"
          ? "Everything is perfect, thank you. I’ll return it at the agreed time."
          : "Great, enjoy it! Let me know if you have any questions.",
      time: "10:31",
    },
  ]);

  const sendMessage = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanMessage = draft.trim();
    if (!cleanMessage) return;
    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        from: "me",
        text: cleanMessage,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setDraft("");
  };

  return (
    <div className="min-h-screen bg-[#f6f8f3] text-[#10231f]">
      <PageHeader onBack={onBack} />
      <main className="mx-auto max-w-[920px] px-5 py-8 lg:px-8 lg:py-12">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-sm font-extrabold text-[#0c675c]"
        >
          <span className="rotate-180">
            <Icon name="arrow" size={17} />
          </span>
          Back to current rentals
        </button>

        <section className="overflow-hidden rounded-[30px] border border-[#dce5df] bg-white shadow-[0_18px_50px_rgba(18,60,53,.08)]">
          <div className="flex items-center justify-between gap-4 border-b border-[#e1e8e3] p-4 sm:p-6">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0c675c] text-lg font-black text-white">
                {rental.person.charAt(0)}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="truncate text-lg font-black">{rental.person}</h1>
                  <span className="h-2 w-2 rounded-full bg-[#42a878]" />
                </div>
                <p className="truncate text-xs text-[#72847f]">
                  {rental.item.name} · usually replies within an hour
                </p>
              </div>
            </div>
            <button
              onClick={onBack}
              className="hidden rounded-full border border-[#d8e2dc] px-4 py-2 text-xs font-extrabold sm:block"
            >
              Close conversation
            </button>
          </div>

          <div className="flex min-h-[470px] flex-col bg-[#f7f9f5]">
            <div className="border-b border-[#e1e8e3] bg-[#edf5f0] px-5 py-3 text-center text-xs font-bold text-[#527069]">
              Keep conversations and arrangements in RentMyStuff for your protection.
            </div>
            <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">
              <p className="text-center text-[11px] font-bold uppercase tracking-[.12em] text-[#91a09b]">
                Today
              </p>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.from === "me" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[78%] rounded-[20px] px-4 py-3 ${
                      message.from === "me"
                        ? "rounded-br-md bg-[#0c675c] text-white"
                        : "rounded-bl-md border border-[#dce5df] bg-white"
                    }`}
                  >
                    <p className="text-sm leading-6">{message.text}</p>
                    <p
                      className={`mt-1 text-right text-[10px] ${
                        message.from === "me" ? "text-white/60" : "text-[#91a09b]"
                      }`}
                    >
                      {message.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <form
              onSubmit={sendMessage}
              className="flex gap-2 border-t border-[#e1e8e3] bg-white p-3 sm:p-5"
            >
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={`Message ${rental.person}…`}
                className="form-field min-w-0 flex-1"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl bg-[#eb6b19] text-white disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                <Icon name="arrow" size={20} />
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

function RentalDetailsPage({
  rental,
  onBack,
  onMessage,
  onHelp,
}: {
  rental: ActiveRental;
  onBack: () => void;
  onMessage: () => void;
  onHelp: () => void;
}) {
  const rentalDays = 4;
  const rentalPrice = rental.item.price * rentalDays;
  const serviceFee = rentalPrice * 0.15;

  return (
    <div className="min-h-screen bg-[#f6f8f3] text-[#10231f]">
      <PageHeader onBack={onBack} />
      <main className="mx-auto max-w-[1050px] px-5 py-10 lg:px-8 lg:py-14">
        <button
          onClick={onBack}
          className="mb-7 flex items-center gap-2 text-sm font-extrabold text-[#0c675c]"
        >
          <span className="rotate-180">
            <Icon name="arrow" size={17} />
          </span>
          Back to current rentals
        </button>

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-6">
            <section className="overflow-hidden rounded-[28px] border border-[#dce5df] bg-white">
              <div className="grid sm:grid-cols-[210px_minmax(0,1fr)]">
                <img
                  src={rental.item.image}
                  alt={rental.item.name}
                  className="h-[220px] w-full object-cover sm:h-full"
                />
                <div className="p-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#e4f0e9] px-3 py-1.5 text-xs font-extrabold text-[#0c675c]">
                    <span className="h-2 w-2 rounded-full bg-[#42a878]" /> {rental.status}
                  </span>
                  <h1 className="mt-4 text-3xl font-black tracking-[-.035em]">
                    {rental.item.name}
                  </h1>
                  <p className="mt-2 text-[#647a73]">
                    You are {rental.role === "renter" ? "renting this item" : "lending this item"}.
                  </p>
                  <button
                    onClick={onMessage}
                    className="mt-6 rounded-full bg-[#0c675c] px-5 py-2.5 text-sm font-extrabold text-white"
                  >
                    Message {rental.person}
                  </button>
                </div>
              </div>
            </section>

            <section className="rounded-[28px] border border-[#dce5df] bg-white p-6 sm:p-7">
              <h2 className="text-xl font-black">Rental information</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "Rental period",
                    value: rental.dates,
                    icon: "calendar" as IconName,
                  },
                  {
                    label: rental.personLabel,
                    value: rental.person,
                    icon: "user" as IconName,
                  },
                  {
                    label: "Pickup area",
                    value: `${rental.item.distance} from you`,
                    icon: "map" as IconName,
                  },
                  {
                    label: "Next step",
                    value: rental.nextStep,
                    icon: "arrow" as IconName,
                  },
                ].map((detail) => (
                  <div key={detail.label} className="rounded-2xl bg-[#f4f7f3] p-4">
                    <span className="flex items-center gap-2 text-xs font-bold text-[#7a8c86]">
                      <Icon name={detail.icon} size={16} className="text-[#0c675c]" />
                      {detail.label}
                    </span>
                    <p className="mt-2 text-sm font-extrabold">{detail.value}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[28px] border border-[#dce5df] bg-white p-6 sm:p-7">
              <h2 className="text-xl font-black">Return and deposit</h2>
              <p className="mt-3 text-sm leading-6 text-[#647a73]">
                The €{rental.item.deposit} deposit is held securely in the app. It is returned 48
                hours after the item is dropped off, provided the owner does not report an issue.
                Any dispute is reviewed individually by RentMyStuff customer support.
              </p>
              <button
                onClick={onHelp}
                className="mt-5 flex items-center gap-2 text-sm font-extrabold text-[#0c675c]"
              >
                <Icon name="shield" size={18} /> Get help with this rental
              </button>
            </section>
          </div>

          <aside className="rounded-[28px] border border-[#dce5df] bg-white p-6 shadow-[0_18px_50px_rgba(18,60,53,.07)] lg:sticky lg:top-[100px]">
            <p className="text-xs font-extrabold uppercase tracking-[.14em] text-[#82938e]">
              Payment summary
            </p>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#647a73]">
                  €{rental.item.price} × {rentalDays} days
                </span>
                <span className="font-bold">€{rentalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#647a73]">Service fee (15%)</span>
                <span className="font-bold">€{serviceFee.toFixed(2)}</span>
              </div>
              <p className="text-[11px] leading-4 text-[#82938e]">
                Includes payment processing and insurance.
              </p>
              <div className="flex justify-between border-t border-[#e3e9e5] pt-3">
                <span className="text-[#647a73]">Deposit held</span>
                <span className="font-bold">€{rental.item.deposit}</span>
              </div>
            </div>
            <div className="mt-5 flex justify-between border-t border-[#e3e9e5] pt-5">
              <span className="font-black">Total</span>
              <span className="text-xl font-black text-[#0c675c]">
                €{(rentalPrice + serviceFee + rental.item.deposit).toFixed(2)}
              </span>
            </div>
            <p className="mt-5 rounded-xl bg-[#edf5f0] p-3 text-xs leading-5 text-[#527069]">
              Rental reference RMS-{String(rental.id).padStart(4, "0")}
            </p>
          </aside>
        </div>
      </main>
    </div>
  );
}

function RentalHelpPage({ rental, onBack }: { rental: ActiveRental; onBack: () => void }) {
  const [issue, setIssue] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f6f8f3] text-[#10231f]">
        <PageHeader onBack={onBack} />
        <main className="mx-auto max-w-[680px] px-5 py-16 text-center lg:px-8">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#e4f0e9] text-[#0c675c]">
            <Icon name="shield" size={34} />
          </span>
          <p className="eyebrow mt-7">Request received</p>
          <h1 className="mt-3 text-[40px] font-black leading-tight tracking-[-.045em]">
            Our support team is on it.
          </h1>
          <p className="mt-4 leading-7 text-[#647a73]">
            We have opened case RMS-S{rental.id}24 for your {rental.item.name}. A specialist will
            review the rental, conversation, and payment information and reply in the app.
          </p>
          <button
            onClick={onBack}
            className="mt-8 rounded-full bg-[#0c675c] px-7 py-3.5 text-sm font-extrabold text-white"
          >
            Back to current rentals
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f8f3] text-[#10231f]">
      <PageHeader onBack={onBack} />
      <main className="mx-auto max-w-[820px] px-5 py-10 lg:px-8 lg:py-14">
        <button
          onClick={onBack}
          className="mb-7 flex items-center gap-2 text-sm font-extrabold text-[#0c675c]"
        >
          <span className="rotate-180">
            <Icon name="arrow" size={17} />
          </span>
          Back to current rentals
        </button>

        <div className="rounded-[30px] border border-[#dce5df] bg-white p-6 shadow-[0_18px_50px_rgba(18,60,53,.07)] sm:p-9">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e4f0e9] text-[#0c675c]">
            <Icon name="shield" size={23} />
          </span>
          <p className="eyebrow mt-6">RentMyStuff support</p>
          <h1 className="mt-3 text-[38px] font-black leading-tight tracking-[-.04em] sm:text-[46px]">
            How can we help?
          </h1>
          <p className="mt-3 leading-7 text-[#647a73]">
            Your request will be linked to the {rental.item.name} rental with {rental.person}.
            Support reviews every case individually.
          </p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (issue && details.trim()) setSubmitted(true);
            }}
            className="mt-8"
          >
            <label>
              <span className="text-sm font-extrabold">What do you need help with?</span>
              <select
                value={issue}
                onChange={(event) => setIssue(event.target.value)}
                className="form-field mt-2"
                required
              >
                <option value="">Choose an issue</option>
                <option>Return or pickup problem</option>
                <option>Item damage</option>
                <option>Deposit or payment</option>
                <option>Item not as described</option>
                <option>Safety concern</option>
                <option>Something else</option>
              </select>
            </label>
            <label className="mt-5 block">
              <span className="text-sm font-extrabold">Tell us what happened</span>
              <textarea
                value={details}
                onChange={(event) => setDetails(event.target.value)}
                rows={6}
                required
                placeholder="Include the important details, dates, and any agreement with the other person."
                className="form-field mt-2 resize-none"
              />
            </label>
            <div className="mt-5 rounded-2xl bg-[#f4f7f3] p-4">
              <p className="text-sm font-extrabold">What happens next?</p>
              <p className="mt-1 text-xs leading-5 text-[#647a73]">
                Support may temporarily keep the deposit blocked while reviewing messages, photos,
                and the account history. Both parties will be contacted before a decision is made.
              </p>
            </div>
            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#eb6b19] px-6 py-4 text-sm font-extrabold text-white"
            >
              Send to customer support <Icon name="arrow" size={18} />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

function BookingPage({
  item,
  onBack,
  onConfirmed,
}: {
  item: RentalItem;
  onBack: () => void;
  onConfirmed: () => void;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [pickupTime, setPickupTime] = useState("18:00");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const days = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const difference = Math.ceil(
      (new Date(`${endDate}T12:00:00`).getTime() - new Date(`${startDate}T12:00:00`).getTime()) /
        86400000,
    );
    return Math.max(1, difference + 1);
  }, [startDate, endDate]);
  const rentalTotal = days * item.price;
  const serviceFee = rentalTotal * 0.15;

  const confirmBooking = (event: React.FormEvent) => {
    event.preventDefault();
    if (!startDate || !endDate || new Date(endDate) < new Date(startDate)) {
      setError("Choose a valid start and end date.");
      return;
    }
    onConfirmed();
  };

  return (
    <div className="min-h-screen bg-[#f6f8f3] text-[#10231f]">
      <PageHeader onBack={onBack} />
      <main className="mx-auto max-w-[1180px] px-5 py-10 lg:px-8 lg:py-14">
        <button
          onClick={onBack}
          className="mb-7 flex items-center gap-2 text-sm font-extrabold text-[#0c675c]"
        >
          <span className="rotate-180">
            <Icon name="arrow" size={17} />
          </span>
          Back to listings
        </button>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_390px]">
          <form onSubmit={confirmBooking} className="space-y-6">
            <div>
              <p className="eyebrow">Secure booking</p>
              <h1 className="mt-3 text-[40px] font-black leading-[1.08] tracking-[-.045em] sm:text-[52px]">
                When do you need it?
              </h1>
              <p className="mt-4 text-lg text-[#647a73]">
                Send your request to {item.owner}. You will only be charged after they accept.
              </p>
            </div>

            <section className="rounded-[28px] border border-[#dfe7e2] bg-white p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e5f1eb] text-[#0c675c]">
                  <Icon name="calendar" size={21} />
                </span>
                <div>
                  <h2 className="text-xl font-black">Rental dates</h2>
                  <p className="text-sm text-[#6b7e78]">Select pickup and return dates.</p>
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="text-sm font-extrabold">Pickup date</span>
                  <input
                    type="date"
                    min={today}
                    value={startDate}
                    onChange={(event) => {
                      setStartDate(event.target.value);
                      if (endDate && event.target.value > endDate) setEndDate("");
                      setError("");
                    }}
                    className="form-field mt-2"
                  />
                </label>
                <label>
                  <span className="text-sm font-extrabold">Return date</span>
                  <input
                    type="date"
                    min={startDate || today}
                    value={endDate}
                    onChange={(event) => {
                      setEndDate(event.target.value);
                      setError("");
                    }}
                    className="form-field mt-2"
                  />
                </label>
              </div>
              {days > 0 && (
                <p className="mt-4 rounded-xl bg-[#edf5f0] px-4 py-3 text-sm font-bold text-[#0c675c]">
                  {days}-day rental selected
                </p>
              )}
            </section>

            <section className="rounded-[28px] border border-[#dfe7e2] bg-white p-5 sm:p-7">
              <h2 className="text-xl font-black">Pickup details</h2>
              <p className="mt-1 text-sm text-[#6b7e78]">
                The exact address is shared once the booking is accepted.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="text-sm font-extrabold">Preferred time</span>
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(event) => setPickupTime(event.target.value)}
                    className="form-field mt-2"
                  />
                </label>
                <div className="rounded-2xl bg-[#f4f7f3] p-4">
                  <span className="text-xs font-extrabold uppercase tracking-[.12em] text-[#82938e]">
                    Pickup area
                  </span>
                  <p className="mt-2 flex items-center gap-2 text-sm font-extrabold">
                    <Icon name="map" size={17} className="text-[#0c675c]" /> {item.distance} from
                    you
                  </p>
                </div>
              </div>
              <label className="mt-5 block">
                <span className="text-sm font-extrabold">Message to {item.owner} (optional)</span>
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  rows={4}
                  placeholder="Introduce yourself or ask a question about the item."
                  className="form-field mt-2 resize-none"
                />
              </label>
            </section>

            {error && (
              <p className="rounded-2xl bg-[#fff0e7] px-4 py-3 text-sm font-semibold text-[#a7460d]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#eb6b19] px-6 py-4 text-sm font-extrabold text-white shadow-[0_12px_30px_rgba(235,107,25,.22)] hover:bg-[#d95c0c]"
            >
              Send booking request <Icon name="arrow" size={18} />
            </button>
          </form>

          <aside className="overflow-hidden rounded-[28px] border border-[#dce5df] bg-white shadow-[0_18px_50px_rgba(18,60,53,.08)] lg:sticky lg:top-[100px]">
            <img src={item.image} alt={item.name} className="h-[220px] w-full object-cover" />
            <div className="p-6">
              <p className="text-xl font-black">{item.name}</p>
              <p className="mt-1 text-sm text-[#72847f]">
                Hosted by {item.owner} · {item.distance}
              </p>
              <div className="mt-5 space-y-3 border-t border-[#e3e9e5] pt-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#647a73]">
                    €{item.price} × {days || "—"} days
                  </span>
                  <span className="font-bold">€{rentalTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#647a73]">
                    Service fee (15%)
                    <span className="mt-0.5 block text-[11px]">
                      Payment processing and insurance included
                    </span>
                  </span>
                  <span className="font-bold">€{serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center gap-1.5 text-[#647a73]">
                    <Icon name="shield" size={15} /> Refundable deposit
                  </span>
                  <span className="font-bold">€{item.deposit}</span>
                </div>
              </div>
              <div className="mt-5 flex items-end justify-between border-t border-[#e3e9e5] pt-5">
                <span className="font-black">Due after approval</span>
                <span className="text-2xl font-black text-[#0c675c]">
                  €{(rentalTotal + serviceFee + item.deposit).toFixed(2)}
                </span>
              </div>
              <div className="mt-4 rounded-xl bg-[#edf5f0] p-3 text-xs leading-5 text-[#527069]">
                <p>
                  The €{item.deposit} deposit is held securely in the app for the duration of the
                  rental. It is automatically returned 48 hours after the item is dropped off,
                  provided the owner has not reported an issue.
                </p>
                <p className="mt-2 border-t border-[#cfe0d6] pt-2">
                  If there is a dispute involving the return, damage, or deposit, RentMyStuff
                  customer support reviews and handles each case individually before any funds are
                  released.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

function LoginPage({
  onBack,
  onSignedIn,
}: {
  onBack: () => void;
  onSignedIn: (name: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.includes("@") || password.length < 6) {
      setError("Enter a valid email and a password of at least 6 characters.");
      return;
    }
    const inferredName = email.split("@")[0].split(/[._-]/)[0];
    onSignedIn(inferredName.charAt(0).toUpperCase() + inferredName.slice(1));
  };

  return (
    <div className="min-h-screen bg-[#f6f8f3] text-[#10231f] lg:grid lg:grid-cols-[1.08fr_.92fr]">
      <div className="relative hidden min-h-screen overflow-hidden bg-[#0c4d46] lg:block">
        <img
          src="https://images.unsplash.com/photo-1772724317350-520faccb15e6?auto=format&fit=crop&w=1400&q=88"
          alt="Neighbors meeting outside their apartment building"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#092f2b] via-[#0c4d46]/25 to-[#0c4d46]/10" />
        <div className="absolute inset-x-0 bottom-0 p-14 text-white xl:p-20">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f18436]">
            <Icon name="leaf" size={24} />
          </div>
          <p className="max-w-[590px] text-[42px] font-black leading-[1.08] tracking-[-.04em]">
            Good things are closer than you think.
          </p>
          <p className="mt-5 max-w-[500px] text-lg leading-8 text-white/75">
            Join neighbors who save money, share more, and give everyday items a second life.
          </p>
          <div className="mt-8 flex items-center gap-3 text-sm font-bold">
            <div className="flex -space-x-2">
              {["#f3aa68", "#93c9ae", "#e8d7bb"].map((color) => (
                <span
                  key={color}
                  className="h-9 w-9 rounded-full border-2 border-[#153d37]"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <span>Trusted by 12,000+ neighbors</span>
          </div>
        </div>
      </div>

      <main className="flex min-h-screen flex-col">
        <div className="flex items-center justify-between px-5 py-5 sm:px-9">
          <button onClick={onBack} aria-label="Back to home">
            <img
              src={logo}
              alt="RentMyStuff"
              className="h-12 w-[150px] object-contain object-left"
            />
          </button>
          <button
            onClick={onBack}
            className="flex items-center gap-2 rounded-full border border-[#d8e2dc] bg-white px-4 py-2.5 text-sm font-bold"
          >
            Back home
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 pb-12 pt-5 sm:px-10">
          <div className="w-full max-w-[460px]">
            <p className="eyebrow">Welcome back</p>
            <h1 className="mt-3 text-[42px] font-black leading-tight tracking-[-.045em] sm:text-[50px]">
              Log in to your neighborhood.
            </h1>
            <p className="mt-4 text-base leading-7 text-[#647a73]">
              Continue renting, sharing, and keeping useful things in motion.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onSignedIn("Neighbor")}
                className="rounded-2xl border border-[#d8e2dc] bg-white px-4 py-3.5 text-sm font-extrabold shadow-sm hover:border-[#0c675c]/50"
              >
                <span className="mr-2 text-[#4285f4]">G</span> Google
              </button>
              <button
                type="button"
                onClick={() => onSignedIn("Neighbor")}
                className="rounded-2xl border border-[#d8e2dc] bg-white px-4 py-3.5 text-sm font-extrabold shadow-sm hover:border-[#0c675c]/50"
              >
                <span className="mr-2 text-lg">●</span> Apple
              </button>
            </div>

            <div className="my-7 flex items-center gap-4 text-xs font-bold uppercase tracking-[.15em] text-[#94a39e]">
              <span className="h-px flex-1 bg-[#d8e2dc]" /> or use email{" "}
              <span className="h-px flex-1 bg-[#d8e2dc]" />
            </div>

            <form onSubmit={submit}>
              <label className="block text-sm font-extrabold" htmlFor="email">
                Email address
              </label>
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-[#d8e2dc] bg-white px-4 focus-within:border-[#0c675c] focus-within:ring-4 focus-within:ring-[#0c675c]/8">
                <span className="text-[#0c675c]">@</span>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-transparent py-4 text-sm font-semibold outline-none"
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <label className="text-sm font-extrabold" htmlFor="password">
                  Password
                </label>
                <button type="button" className="text-xs font-extrabold text-[#0c675c]">
                  Forgot password?
                </button>
              </div>
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-[#d8e2dc] bg-white px-4 focus-within:border-[#0c675c] focus-within:ring-4 focus-within:ring-[#0c675c]/8">
                <Icon name="shield" size={18} className="text-[#0c675c]" />
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full bg-transparent py-4 text-sm font-semibold outline-none"
                />
              </div>

              {error && (
                <p className="mt-3 rounded-xl bg-[#fff0e7] px-4 py-3 text-sm font-semibold text-[#a7460d]">
                  {error}
                </p>
              )}

              <label className="mt-5 flex items-center gap-3 text-sm font-semibold text-[#5d716b]">
                <input type="checkbox" className="h-4 w-4 accent-[#0c675c]" /> Keep me logged in
              </label>

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0c675c] px-5 py-4 text-sm font-extrabold text-white shadow-[0_12px_30px_rgba(12,103,92,.2)] hover:-translate-y-0.5 hover:bg-[#09584f]"
              >
                Log in <Icon name="arrow" size={18} />
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-[#657a73]">
              New to RentMyStuff?{" "}
              <button className="font-extrabold text-[#0c675c]">Create an account</button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

function ListingPage({
  location,
  onBack,
  onPublished,
}: {
  location: string;
  onBack: () => void;
  onPublished: (title: string) => void;
}) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [condition, setCondition] = useState("Very good");
  const [price, setPrice] = useState("");
  const [deposit, setDeposit] = useState("");
  const [pickupLocation, setPickupLocation] = useState(location);
  const [availability, setAvailability] = useState("Available every day");
  const [photo, setPhoto] = useState("");
  const [extraPhotos, setExtraPhotos] = useState<string[]>([]);
  const [error, setError] = useState("");

  const completed = [photo, title.trim(), category, description.trim(), price].filter(
    Boolean,
  ).length;
  const progress = Math.round((completed / 5) * 100);
  const dailyPrice = Number(price) || 0;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!photo || !title.trim() || !category || !dailyPrice || !description.trim()) {
      setError("Add a photo and complete the essential item details before publishing.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    onPublished(title.trim());
  };

  return (
    <div className="min-h-screen bg-[#f6f8f3] text-[#10231f]">
      <header className="sticky top-0 z-40 border-b border-[#dfe6e1] bg-[#fbfcf7]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-5 lg:px-8">
          <button onClick={onBack} aria-label="Back to home">
            <img
              src={logo}
              alt="RentMyStuff"
              className="h-12 w-[145px] object-contain object-left"
            />
          </button>
          <div className="hidden items-center gap-3 sm:flex">
            <span className="text-xs font-bold text-[#758781]">{progress}% complete</span>
            <div className="h-2 w-32 overflow-hidden rounded-full bg-[#dfe8e2]">
              <div
                className="h-full rounded-full bg-[#0c675c] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <button
            onClick={onBack}
            className="rounded-full border border-[#d8e2dc] bg-white px-4 py-2.5 text-sm font-bold"
          >
            Exit
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-5 py-10 lg:px-8 lg:py-14">
        <div className="mb-10 max-w-[700px]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#e4f0e9] px-3.5 py-2 text-xs font-extrabold text-[#0c675c]">
            <Icon name="spark" size={15} /> Start earning from what you own
          </div>
          <h1 className="text-[42px] font-black leading-[1.03] tracking-[-.05em] sm:text-[58px]">
            List something your neighbors will love.
          </h1>
          <p className="mt-5 text-lg leading-8 text-[#60756e]">
            A clear photo and a few useful details are all you need. You can update your listing at
            any time.
          </p>
        </div>

        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#efc4aa] bg-[#fff1e8] p-4 text-sm font-semibold text-[#9b4616]">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eb6b19] text-xs text-white">
              !
            </span>
            {error}
          </div>
        )}

        <form
          onSubmit={submit}
          className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_360px]"
        >
          <div className="space-y-6">
            <section className="rounded-[28px] border border-[#dfe7e2] bg-white p-5 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e5f1eb] text-[#0c675c]">
                  <Icon name="camera" size={20} />
                </span>
                <div>
                  <h2 className="text-xl font-black">Show off your item</h2>
                  <p className="mt-1 text-sm leading-6 text-[#6b7e78]">
                    Use a bright, clear photo. The first image will be your cover.
                  </p>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-[1.5fr_.75fr_.75fr]">
                <label className="group relative flex min-h-[230px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[22px] border-2 border-dashed border-[#bfd1c7] bg-[#f6f9f5] text-center hover:border-[#0c675c]">
                  {photo ? (
                    <>
                      <img
                        src={photo}
                        alt="Item preview"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 bg-[#0a2722]/20 opacity-0 transition group-hover:opacity-100" />
                      <span className="relative rounded-full bg-white px-4 py-2 text-xs font-extrabold opacity-0 shadow-lg transition group-hover:opacity-100">
                        Replace cover
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e4f0e9] text-[#0c675c]">
                        <Icon name="camera" size={24} />
                      </span>
                      <span className="mt-4 text-sm font-extrabold">Add cover photo</span>
                      <span className="mt-1 text-xs text-[#7c8e88]">JPG, PNG up to 10 MB</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="sr-only"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) setPhoto(URL.createObjectURL(file));
                    }}
                  />
                </label>
                {[0, 1].map((slot) => (
                  <label
                    key={slot}
                    className="relative flex min-h-[110px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[20px] border-2 border-dashed border-[#d4dfd8] bg-[#fafbf8] text-[#82938e] hover:border-[#0c675c]"
                  >
                    {extraPhotos[slot] ? (
                      <img
                        src={extraPhotos[slot]}
                        alt={`Additional item view ${slot + 1}`}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <>
                        <span className="text-2xl font-light">+</span>
                        <span className="mt-1 text-xs font-bold">Add photo</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (!file) return;
                        setExtraPhotos((current) => {
                          const next = [...current];
                          next[slot] = URL.createObjectURL(file);
                          return next;
                        });
                      }}
                    />
                  </label>
                ))}
              </div>
            </section>

            <section className="rounded-[28px] border border-[#dfe7e2] bg-white p-5 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0e4] text-[#eb6b19]">
                  <Icon name="tools" size={20} />
                </span>
                <div>
                  <h2 className="text-xl font-black">Tell us about it</h2>
                  <p className="mt-1 text-sm leading-6 text-[#6b7e78]">
                    Help renters understand exactly what they are booking.
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label className="sm:col-span-2">
                  <span className="text-sm font-extrabold">Listing title *</span>
                  <input
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    maxLength={60}
                    placeholder="e.g. Bosch cordless drill with bits"
                    className="form-field mt-2"
                  />
                  <span className="mt-1.5 block text-right text-xs text-[#91a09b]">
                    {title.length}/60
                  </span>
                </label>
                <label>
                  <span className="text-sm font-extrabold">Category *</span>
                  <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="form-field mt-2"
                  >
                    <option value="">Choose a category</option>
                    {categories.slice(1).map((item) => (
                      <option key={item.name}>{item.name}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="text-sm font-extrabold">Condition</span>
                  <select
                    value={condition}
                    onChange={(event) => setCondition(event.target.value)}
                    className="form-field mt-2"
                  >
                    <option>Like new</option>
                    <option>Very good</option>
                    <option>Good</option>
                    <option>Well used</option>
                  </select>
                </label>
                <label className="sm:col-span-2">
                  <span className="text-sm font-extrabold">Description *</span>
                  <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    rows={5}
                    maxLength={500}
                    placeholder="What is included? How does it work? Mention any useful details or quirks."
                    className="form-field mt-2 resize-none"
                  />
                  <span className="mt-1.5 block text-right text-xs text-[#91a09b]">
                    {description.length}/500
                  </span>
                </label>
              </div>
            </section>

            <section className="rounded-[28px] border border-[#dfe7e2] bg-white p-5 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e5f1eb] text-[#0c675c]">
                  <span className="text-lg font-black">€</span>
                </span>
                <div>
                  <h2 className="text-xl font-black">Set your price</h2>
                  <p className="mt-1 text-sm leading-6 text-[#6b7e78]">
                    Similar items nearby are usually listed for €7–€14 per day.
                  </p>
                </div>
              </div>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="text-sm font-extrabold">Daily price *</span>
                  <div className="relative mt-2">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-[#0c675c]">
                      €
                    </span>
                    <input
                      type="number"
                      min="1"
                      value={price}
                      onChange={(event) => setPrice(event.target.value)}
                      placeholder="10"
                      className="form-field pl-9"
                    />
                  </div>
                </label>
                <label>
                  <span className="text-sm font-extrabold">Security deposit</span>
                  <div className="relative mt-2">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-[#0c675c]">
                      €
                    </span>
                    <input
                      type="number"
                      min="0"
                      value={deposit}
                      onChange={(event) => setDeposit(event.target.value)}
                      placeholder="50"
                      className="form-field pl-9"
                    />
                  </div>
                  <span className="mt-2 block text-xs leading-5 text-[#72847f]">
                    Average deposit for similar items:{" "}
                    <strong className="text-[#0c675c]">€50</strong>
                  </span>
                </label>
              </div>
              {dailyPrice > 0 && (
                <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#edf5f0] px-4 py-3 text-sm">
                  <span className="font-semibold text-[#60756e]">
                    You earn after 15% service fee
                  </span>
                  <span className="font-black text-[#0c675c]">
                    €{(dailyPrice * 0.85).toFixed(2)} / day
                  </span>
                </div>
              )}
            </section>

            <section className="rounded-[28px] border border-[#dfe7e2] bg-white p-5 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0e4] text-[#eb6b19]">
                  <Icon name="map" size={20} />
                </span>
                <div>
                  <h2 className="text-xl font-black">Pickup & availability</h2>
                  <p className="mt-1 text-sm leading-6 text-[#6b7e78]">
                    Your exact address stays private until a booking is confirmed.
                  </p>
                </div>
              </div>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="text-sm font-extrabold">Pickup area</span>
                  <input
                    value={pickupLocation}
                    onChange={(event) => setPickupLocation(event.target.value)}
                    placeholder="City or neighborhood"
                    className="form-field mt-2"
                  />
                </label>
                <label>
                  <span className="text-sm font-extrabold">General availability</span>
                  <select
                    value={availability}
                    onChange={(event) => setAvailability(event.target.value)}
                    className="form-field mt-2"
                  >
                    <option>Available every day</option>
                    <option>Weekends only</option>
                    <option>Weekdays only</option>
                    <option>On request</option>
                  </select>
                </label>
              </div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-[100px]">
            <div className="overflow-hidden rounded-[28px] border border-[#dce5df] bg-white shadow-[0_18px_50px_rgba(18,60,53,.08)]">
              <div className="relative flex h-[210px] items-center justify-center bg-[#edf2ed]">
                {photo ? (
                  <img src={photo} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="text-center text-[#879791]">
                    <Icon name="camera" size={30} className="mx-auto" />
                    <p className="mt-2 text-xs font-bold">Your cover photo</p>
                  </div>
                )}
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-extrabold text-[#0c675c]">
                  Preview
                </span>
              </div>
              <div className="p-5">
                <p className="text-lg font-black">{title || "Your item title"}</p>
                <p className="mt-1 text-sm text-[#72847f]">
                  {condition} · {pickupLocation || "Your location"}
                </p>
                <div className="mt-5 flex items-end justify-between border-t border-[#e3e9e5] pt-4">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-[#0c675c]">
                    <Icon name="shield" size={16} /> Protected rental
                  </span>
                  <p className="text-xl font-black">
                    €{dailyPrice || "—"}
                    <span className="text-xs font-semibold text-[#72847f]"> / day</span>
                  </p>
                </div>
                <p className="mt-3 text-right text-xs font-bold text-[#647a73]">
                  {deposit ? `€${deposit} refundable deposit` : "Deposit not set"}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-[22px] bg-[#0c4d46] p-5 text-white">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <Icon name="shield" size={19} className="text-[#92d4b2]" /> You're protected
              </div>
              <p className="mt-2 text-xs leading-5 text-white/65">
                Eligible rentals include secure payment, verified profiles, deposits, and damage
                protection.
              </p>
            </div>

            <button
              type="submit"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#eb6b19] px-6 py-4 text-sm font-extrabold text-white shadow-[0_12px_30px_rgba(235,107,25,.22)] hover:-translate-y-0.5 hover:bg-[#d95c0c]"
            >
              Publish listing <Icon name="arrow" size={18} />
            </button>
            <p className="mt-3 text-center text-xs leading-5 text-[#7a8c86]">
              By publishing, you agree to our listing and community guidelines.
            </p>
          </aside>
        </form>
      </main>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All items");
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<number[]>([2]);
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [view, setView] = useState<
    | "home"
    | "login"
    | "listing"
    | "favorites"
    | "rentals"
    | "conversation"
    | "rental-details"
    | "rental-help"
    | "booking"
  >("home");
  const [selectedItem, setSelectedItem] = useState<RentalItem>(items[0]);
  const [selectedRental, setSelectedRental] = useState<ActiveRental>(activeRentals[0]);
  const [userName, setUserName] = useState("");
  const [locationOpen, setLocationOpen] = useState(false);
  const [location, setLocation] = useState(
    () => localStorage.getItem("rms-location") || "Paris, 11th",
  );
  const [locationDraft, setLocationDraft] = useState("");
  const [locating, setLocating] = useState(false);

  const visibleItems = useMemo(
    () =>
      items.filter((item) => {
        const inCategory = activeCategory === "All items" || item.category === activeCategory;
        const matches =
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase());
        return inCategory && matches;
      }),
    [activeCategory, query],
  );

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [view]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id],
    );
  };

  const openBooking = (item: RentalItem) => {
    setSelectedItem(item);
    setView("booking");
  };

  const saveLocation = (nextLocation: string) => {
    const cleanLocation = nextLocation.trim();
    if (!cleanLocation) return;
    setLocation(cleanLocation);
    localStorage.setItem("rms-location", cleanLocation);
    setLocationOpen(false);
    setLocationDraft("");
    notify(`Location updated to ${cleanLocation}.`);
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      notify("Location services are not supported by this browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        localStorage.setItem(
          "rms-coordinates",
          `${position.coords.latitude},${position.coords.longitude}`,
        );
        setLocating(false);
        saveLocation("Current location");
      },
      () => {
        setLocating(false);
        notify("We couldn't access your location. Enter it manually instead.");
      },
      { enableHighAccuracy: false, timeout: 8000 },
    );
  };

  if (view === "login") {
    return (
      <LoginPage
        onBack={() => setView("home")}
        onSignedIn={(name) => {
          setUserName(name);
          setView("home");
          notify(`Welcome back, ${name}.`);
        }}
      />
    );
  }

  if (view === "listing") {
    return (
      <ListingPage
        location={location}
        onBack={() => setView("home")}
        onPublished={(title) => {
          setView("home");
          notify(`“${title}” is ready for your neighbors.`);
        }}
      />
    );
  }

  if (view === "favorites") {
    return (
      <FavoritesPage
        favorites={favorites}
        onBack={() => setView("home")}
        onToggleFavorite={toggleFavorite}
        onRent={openBooking}
      />
    );
  }

  if (view === "rentals") {
    return (
      <CurrentRentalsPage
        onBack={() => setView("home")}
        onMessage={(rental) => {
          setSelectedRental(rental);
          setView("conversation");
        }}
        onDetails={(rental) => {
          setSelectedRental(rental);
          setView("rental-details");
        }}
        onHelp={(rental) => {
          setSelectedRental(rental);
          setView("rental-help");
        }}
      />
    );
  }

  if (view === "conversation") {
    return <ConversationPage rental={selectedRental} onBack={() => setView("rentals")} />;
  }

  if (view === "rental-details") {
    return (
      <RentalDetailsPage
        rental={selectedRental}
        onBack={() => setView("rentals")}
        onMessage={() => setView("conversation")}
        onHelp={() => setView("rental-help")}
      />
    );
  }

  if (view === "rental-help") {
    return <RentalHelpPage rental={selectedRental} onBack={() => setView("rentals")} />;
  }

  if (view === "booking") {
    return (
      <BookingPage
        item={selectedItem}
        onBack={() => setView("home")}
        onConfirmed={() => {
          setView("home");
          notify(`Your request for “${selectedItem.name}” was sent to ${selectedItem.owner}.`);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#fbfcf7] text-[#10231f]">
      <header className="sticky top-0 z-40 border-b border-[#123c35]/8 bg-[#fbfcf7]/94 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
          <a href="#" className="flex shrink-0 items-center" aria-label="RentMyStuff home">
            <img
              src={logo}
              alt="RentMyStuff"
              className="h-12 w-[145px] object-contain object-left"
            />
          </a>
          <nav className="hidden items-center gap-6 text-[14px] font-semibold xl:flex">
            <a href="#explore" className="hover:text-[#eb6b19]">
              Explore
            </a>
            <a href="#how" className="hover:text-[#eb6b19]">
              How it works
            </a>
            <a href="#impact" className="hover:text-[#eb6b19]">
              Our impact
            </a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => setView("favorites")}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#edf2eb] text-[#173b34]"
              aria-label={`Favorites, ${favorites.length} saved`}
              title="Favorites"
            >
              <Icon
                name="heart"
                size={18}
                className={favorites.length ? "fill-[#eb6b19] text-[#eb6b19]" : ""}
              />
              {favorites.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#eb6b19] px-1 text-[10px] font-black text-white">
                  {favorites.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setView("rentals")}
              className="flex items-center gap-2 rounded-full bg-[#e4f0e9] px-3 py-2.5 text-sm font-extrabold text-[#0c675c]"
            >
              <Icon name="calendar" size={17} />
              <span className="hidden xl:inline">Current rentals</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-black">
                {activeRentals.length}
              </span>
            </button>
            <button
              onClick={() => setLocationOpen(true)}
              className="flex max-w-[170px] items-center gap-2 rounded-full bg-[#edf2eb] px-4 py-2.5 text-sm font-bold text-[#0c675c]"
            >
              <Icon name="map" size={16} /> <span className="truncate">{location}</span>
            </button>
            <button
              onClick={() => setView("login")}
              className="rounded-full px-4 py-2.5 text-sm font-bold hover:bg-[#eaf1eb]"
            >
              {userName ? `Hi, ${userName}` : "Log in"}
            </button>
            <button
              onClick={() => setView("listing")}
              className="rounded-full bg-[#0c675c] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#09584f]"
            >
              List an item
            </button>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full bg-[#edf2eb] p-2.5 md:hidden"
            aria-label="Toggle menu"
          >
            <Icon name="menu" />
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-[#123c35]/8 bg-white px-5 py-4 md:hidden">
            <div className="flex flex-col gap-4 font-semibold">
              <a href="#explore">Explore</a>
              <a href="#how">How it works</a>
              <a href="#impact">Our impact</a>
              <button
                onClick={() => {
                  setView("favorites");
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 text-left"
              >
                <Icon
                  name="heart"
                  size={18}
                  className={favorites.length ? "fill-[#eb6b19] text-[#eb6b19]" : ""}
                />
                Favorites {favorites.length > 0 && `(${favorites.length})`}
              </button>
              <button
                onClick={() => {
                  setView("rentals");
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 text-left"
              >
                <Icon name="calendar" size={18} />
                Current rentals ({activeRentals.length})
              </button>
              <button
                onClick={() => {
                  setLocationOpen(true);
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 text-left text-[#0c675c]"
              >
                <Icon name="map" size={18} /> {location}
              </button>
              <button
                onClick={() => {
                  setView("login");
                  setMenuOpen(false);
                }}
                className="text-left"
              >
                {userName ? `Hi, ${userName}` : "Log in"}
              </button>
              <button
                onClick={() => {
                  setView("listing");
                  setMenuOpen(false);
                }}
                className="rounded-full bg-[#0c675c] py-3 text-white"
              >
                List an item
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden px-5 pb-16 pt-12 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="hero-orb absolute -right-24 top-8 h-[420px] w-[420px] rounded-full opacity-50" />
          <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1.02fr_.98fr]">
            <div className="relative z-10">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#0c675c]/15 bg-white px-4 py-2 text-[13px] font-bold text-[#0c675c] shadow-sm">
                <Icon name="leaf" size={17} /> Share more. Buy less.
              </div>
              <h1 className="max-w-[690px] text-[48px] font-black leading-[.98] tracking-[-.055em] sm:text-[64px] lg:text-[76px]">
                Everything you need, <span className="text-[#eb6b19]">right next door.</span>
              </h1>
              <p className="mt-7 max-w-[590px] text-lg leading-8 text-[#48635d]">
                Rent useful things from trusted people nearby. Save money, earn from what you own,
                and make your neighborhood a little more circular.
              </p>
              <div className="mt-8 flex max-w-[650px] flex-col rounded-[24px] bg-white p-2.5 shadow-[0_20px_60px_rgba(22,65,54,.12)] sm:flex-row">
                <label className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3">
                  <Icon name="search" className="shrink-0 text-[#0c675c]" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="What do you need?"
                    className="w-full bg-transparent text-[15px] font-semibold outline-none placeholder:text-[#80918c]"
                  />
                </label>
                <div className="hidden w-px bg-[#dbe4df] sm:block" />
                <button
                  onClick={() => setLocationOpen(true)}
                  className="flex items-center justify-center gap-2 rounded-[17px] bg-[#eb6b19] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#d95c0c]"
                >
                  <Icon name="map" size={18} />{" "}
                  <span className="max-w-[130px] truncate">{location}</span>{" "}
                  <Icon name="chevron" size={18} />
                </button>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-[#48635d]">
                <span className="flex items-center gap-2">
                  <Icon name="shield" size={18} className="text-[#0c675c]" /> Every rental protected
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="star" size={17} className="fill-[#f1a13a] text-[#f1a13a]" /> 4.9
                  average rating
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[560px]">
              <div className="absolute -left-8 top-16 h-40 w-40 rounded-full bg-[#f5b16d]/35 blur-3xl" />
              <div className="relative overflow-hidden rounded-[38px] bg-[#e6eee7] p-4 shadow-[0_28px_80px_rgba(18,60,53,.18)] sm:p-5">
                <img
                  src="https://images.unsplash.com/photo-1772724317350-520faccb15e6?auto=format&fit=crop&w=1200&q=85"
                  alt="Neighbors meeting outside their apartment building"
                  className="h-[430px] w-full rounded-[28px] object-cover sm:h-[520px]"
                />
                <div className="absolute left-7 top-8 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
                  <p className="text-[11px] font-extrabold uppercase tracking-[.15em] text-[#769088]">
                    Near you now
                  </p>
                  <p className="mt-1 text-xl font-black">1,280 items</p>
                </div>
                <div className="absolute bottom-8 left-7 right-7 flex items-center gap-3 rounded-[20px] bg-[#10231f]/90 p-3 text-white shadow-xl backdrop-blur sm:right-auto sm:min-w-[300px]">
                  <img
                    src={items[0].image}
                    alt=""
                    className="h-16 w-16 rounded-[14px] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">Cordless drill set</p>
                    <p className="mt-1 text-xs text-white/65">400 m away · €9/day</p>
                  </div>
                  <button
                    onClick={() => openBooking(items[0])}
                    className="rounded-full bg-[#eb6b19] p-2"
                    aria-label="Book the cordless drill set"
                  >
                    <Icon name="chevron" size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="explore" className="bg-white px-5 py-16 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1240px]">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Explore nearby</p>
                <h2 className="section-title mt-3">Useful things, around the corner.</h2>
              </div>
              <button
                onClick={() => {
                  setActiveCategory("All items");
                  setQuery("");
                }}
                className="flex items-center gap-2 self-start text-sm font-extrabold text-[#0c675c]"
              >
                View all listings <Icon name="arrow" size={18} />
              </button>
            </div>
            <div className="no-scrollbar mt-9 flex gap-2.5 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition ${activeCategory === category.name ? "border-[#0c675c] bg-[#0c675c] text-white" : "border-[#dce5df] bg-white text-[#49645d] hover:border-[#0c675c]/40"}`}
                >
                  <Icon name={category.icon} size={17} />
                  {category.name}
                </button>
              ))}
            </div>
            {visibleItems.length ? (
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleItems.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    isFavorite={favorites.includes(item.id)}
                    onToggleFavorite={() => toggleFavorite(item.id)}
                    onRent={() => openBooking(item)}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-[28px] bg-[#f1f5f0] p-12 text-center">
                <p className="text-xl font-black">No exact matches yet</p>
                <p className="mt-2 text-[#647a73]">Try another item or browse all categories.</p>
                <button
                  onClick={() => {
                    setQuery("");
                    setActiveCategory("All items");
                  }}
                  className="mt-5 rounded-full bg-[#0c675c] px-5 py-3 text-sm font-bold text-white"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </section>

        <section id="how" className="px-5 py-16 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-[640px]">
              <p className="eyebrow">Simple by design</p>
              <h2 className="section-title mt-3">Borrow with confidence.</h2>
              <p className="mt-5 text-lg leading-8 text-[#597069]">
                From first search to return, every step is designed to make sharing feel as easy—and
                safe—as buying.
              </p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {[
                {
                  n: "01",
                  icon: "search" as IconName,
                  title: "Find it nearby",
                  text: "Search thousands of useful items and choose a neighbor close to you.",
                },
                {
                  n: "02",
                  icon: "calendar" as IconName,
                  title: "Book securely",
                  text: "Choose your dates and pay in-app. Protection and deposits are handled.",
                },
                {
                  n: "03",
                  icon: "user" as IconName,
                  title: "Meet & share",
                  text: "Pick it up locally, use it, return it, and leave a trusted review.",
                },
              ].map((step) => (
                <div
                  key={step.n}
                  className="relative overflow-hidden rounded-[28px] border border-[#dce6df] bg-white p-7"
                >
                  <span className="absolute right-5 top-3 text-[70px] font-black tracking-[-.08em] text-[#edf2ed]">
                    {step.n}
                  </span>
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e6f1ec] text-[#0c675c]">
                    <Icon name={step.icon} />
                  </div>
                  <h3 className="relative mt-8 text-xl font-black">{step.title}</h3>
                  <p className="relative mt-3 leading-7 text-[#647a73]">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="impact" className="bg-[#0c4d46] px-5 py-16 text-white lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[.86fr_1.14fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#90d6b1]">
                The bigger picture
              </p>
              <h2 className="mt-4 text-[42px] font-black leading-[1.03] tracking-[-.045em] sm:text-[56px]">
                Your cupboard is full of possibilities.
              </h2>
              <p className="mt-6 max-w-[520px] text-lg leading-8 text-white/70">
                A third of household goods sit unused. Sharing them keeps value in the neighborhood,
                reduces waste, and makes everyday needs more affordable.
              </p>
              <div className="mt-9 grid grid-cols-2 gap-3">
                <div className="rounded-[22px] bg-white/8 p-5">
                  <p className="text-3xl font-black text-[#f28a3d]">33%</p>
                  <p className="mt-2 text-sm leading-5 text-white/65">
                    of household goods are unused
                  </p>
                </div>
                <div className="rounded-[22px] bg-white/8 p-5">
                  <p className="text-3xl font-black text-[#90d6b1]">€320</p>
                  <p className="mt-2 text-sm leading-5 text-white/65">
                    average dormant value per person
                  </p>
                </div>
              </div>
            </div>
            <div className="relative rounded-[30px] bg-[#f7faf5] p-3 shadow-2xl sm:p-6">
              <div className="mb-4 flex items-center justify-between px-2">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#0c675c]">
                    Key indicators
                  </p>
                  <p className="mt-1 text-sm text-[#61766f]">Why local sharing matters</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e2f1e8] text-[#0c675c]">
                  <Icon name="leaf" />
                </div>
              </div>
              <img
                src={indicators}
                alt="Key indicators showing unused household items in France"
                className="w-full rounded-[18px] border border-[#d9e6dd]"
              />
            </div>
          </div>
        </section>

        <section className="px-5 py-16 lg:px-8 lg:py-24">
          <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-8 overflow-hidden rounded-[34px] bg-[#f3aa68] px-7 py-12 sm:px-12 lg:flex-row lg:py-14">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#70401f]">
                Have something gathering dust?
              </p>
              <h2 className="mt-3 max-w-[680px] text-[38px] font-black leading-[1.05] tracking-[-.04em] text-[#10231f] sm:text-[48px]">
                Turn your unused stuff into extra income.
              </h2>
            </div>
            <button
              onClick={() => setView("listing")}
              className="flex shrink-0 items-center gap-2 rounded-full bg-[#10231f] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-1"
            >
              List your first item <Icon name="arrow" size={18} />
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#dce5df] bg-white px-5 py-10 lg:px-8">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-6 sm:flex-row">
          <img src={logo} alt="RentMyStuff" className="h-12 w-[150px] object-contain object-left" />
          <p className="text-center text-sm text-[#72847f]">
            Making every neighborhood a shared resource.
          </p>
          <div className="flex gap-5 text-sm font-bold">
            <a href="#how">Safety</a>
            <a href="#impact">Impact</a>
            <a href="#explore">Explore</a>
          </div>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#10231f] px-5 py-3 text-sm font-bold text-white shadow-2xl"
        >
          {toast}
        </div>
      )}

      {locationOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#071c18]/55 p-0 backdrop-blur-sm sm:items-center sm:p-5"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setLocationOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="location-title"
            className="w-full max-w-[520px] rounded-t-[30px] bg-[#fbfcf7] p-6 shadow-2xl sm:rounded-[30px] sm:p-8"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow">Your neighborhood</p>
                <h2 id="location-title" className="mt-2 text-3xl font-black tracking-[-.035em]">
                  Set your location
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#647a73]">
                  We use it to show items available close to you.
                </p>
              </div>
              <button
                onClick={() => setLocationOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e9efea] text-xl"
                aria-label="Close location picker"
              >
                ×
              </button>
            </div>

            <button
              onClick={useCurrentLocation}
              disabled={locating}
              className="mt-7 flex w-full items-center justify-between rounded-2xl bg-[#e3f0e9] p-4 text-left text-[#0c675c] disabled:opacity-60"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
                  <Icon name="map" size={19} />
                </span>
                <span>
                  <span className="block text-sm font-extrabold">
                    {locating ? "Finding your location…" : "Use my current location"}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#557a70]">
                    Allow access in your browser
                  </span>
                </span>
              </span>
              <Icon name="chevron" size={18} />
            </button>

            <div className="my-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.14em] text-[#91a09b]">
              <span className="h-px flex-1 bg-[#d8e2dc]" /> or enter a place{" "}
              <span className="h-px flex-1 bg-[#d8e2dc]" />
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                saveLocation(locationDraft);
              }}
              className="flex gap-2"
            >
              <label className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-[#d8e2dc] bg-white px-4 focus-within:border-[#0c675c]">
                <Icon name="search" size={18} className="text-[#0c675c]" />
                <input
                  autoFocus
                  value={locationDraft}
                  onChange={(event) => setLocationDraft(event.target.value)}
                  placeholder="City, district or postal code"
                  className="min-w-0 flex-1 bg-transparent py-4 text-sm font-semibold outline-none"
                />
              </label>
              <button
                type="submit"
                disabled={!locationDraft.trim()}
                className="rounded-2xl bg-[#eb6b19] px-5 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-45"
              >
                Set
              </button>
            </form>

            <p className="mb-3 mt-6 text-xs font-extrabold uppercase tracking-[.14em] text-[#82938e]">
              Popular nearby
            </p>
            <div className="grid grid-cols-2 gap-2">
              {["Paris, 11th", "Paris, 5th", "Lyon Centre", "Bordeaux"].map((place) => (
                <button
                  key={place}
                  onClick={() => saveLocation(place)}
                  className={`rounded-xl border px-3 py-3 text-left text-sm font-bold ${location === place ? "border-[#0c675c] bg-[#e8f2ed] text-[#0c675c]" : "border-[#dce5df] bg-white hover:border-[#0c675c]/40"}`}
                >
                  {place}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
