import catRoom from "@/shared/assets/cat/room.png";
import catScratchingPost from "@/shared/assets/cat/scratching-post.png";
import catShelf from "@/shared/assets/cat/shelf.png";
import catFood from "@/shared/assets/cat/food.png";
import catWaterBowl from "@/shared/assets/cat/water-bowl.png";
import catLitterBox from "@/shared/assets/cat/litter-box.png";
import catBed from "@/shared/assets/cat/bed.png";

import dogRoom from "@/shared/assets/dog/room.png";
import dogBed from "@/shared/assets/dog/bed.png";
import dogFood from "@/shared/assets/dog/food.png";
import dogBowls from "@/shared/assets/dog/bowls.png";
import dogHarnessLeash from "@/shared/assets/dog/harness-leash.png";
import dogChewToy from "@/shared/assets/dog/chew-toy.png";
import dogBall from "@/shared/assets/dog/ball.png";

import hamsterRoom from "@/shared/assets/hamster/room.png";
import hamsterWheel from "@/shared/assets/hamster/wheel.png";
import hamsterHideout from "@/shared/assets/hamster/hideout.png";
import hamsterGrainFood from "@/shared/assets/hamster/grain-food.png";
import hamsterSandBath from "@/shared/assets/hamster/sand-bath.png";
import hamsterWaterBottle from "@/shared/assets/hamster/water-bottle.png";
import hamsterTunnel from "@/shared/assets/hamster/tunnel.png";

export const ROOM_BOXES = {
  cat: {
    title: "Комната кота",
    background: catRoom,
    items: [
      {
        id: "cat-scratcher",
        title: "Когтеточка",
        icon: catScratchingPost,
        size: "md",
        fact: "Помогает стачивать когти, разминать спину и оставлять запах в разрешённом месте.",
      },
      {
        id: "cat-shelf",
        title: "Настенная полка",
        icon: catShelf,
        size: "lg",
        fact: "Высота даёт чувство безопасности и удобный обзор всей комнаты сверху.",
      },
      {
        id: "cat-food",
        title: "Корм",
        icon: catFood,
        size: "sm",
        fact: "Коту важны животный белок и таурин в составе, а влажный корм помогает добирать воду.",
      },
      {
        id: "cat-water-bowl",
        title: "Миска с водой",
        icon: catWaterBowl,
        size: "md",
        fact: "Лучше ставить её отдельно от еды: так коты обычно пьют охотнее.",
      },
      {
        id: "cat-litter-box",
        title: "Лоток",
        icon: catLitterBox,
        size: "lg",
        fact: "Должен стоять в тихом углу подальше от мисок, чтобы животному было спокойно.",
      },
      {
        id: "cat-bed",
        title: "Лежанка у окна",
        icon: catBed,
        size: "lg",
        fact: "Тёплое место для дневного сна и наблюдения за птицами и улицей.",
      },
    ],
  },
  dog: {
    title: "Комната собаки",
    background: dogRoom,
    items: [
      {
        id: "dog-mattress",
        title: "Лежак",
        icon: dogBed,
        size: "lg",
        fact: "Собственное место для отдыха, где собаку никто не тревожит после прогулки.",
      },
      {
        id: "dog-food",
        title: "Корм",
        icon: dogFood,
        size: "md",
        fact: "Собаке подбирают корм по размеру, возрасту и активности, с балансом белков, жиров и клетчатки.",
      },
      {
        id: "dog-bowls",
        title: "Миски на подставке",
        icon: dogBowls,
        size: "lg",
        fact: "Не скользят по полу во время еды и помогают держать зону кормления аккуратной.",
      },
      {
        id: "dog-leash",
        title: "Шлейка и поводок",
        icon: dogHarnessLeash,
        size: "md",
        fact: "Удобнее хранить рядом со входом, чтобы сборы на прогулку занимали минуту.",
      },
      {
        id: "dog-chew-toy",
        title: "Игрушка для жевания",
        icon: dogChewToy,
        size: "sm",
        fact: "Снимает напряжение, занимает зубы и бережёт ножки мебели и обувь.",
      },
      {
        id: "dog-ball",
        title: "Мячик",
        icon: dogBall,
        size: "sm",
        fact: "Подходит для активных игр дома и на улице, помогает выплеснуть энергию.",
      },
    ],
  },
  hamster: {
    title: "Комната хомяка",
    background: hamsterRoom,
    items: [
      {
        id: "hamster-wheel",
        title: "Беговое колесо",
        icon: hamsterWheel,
        size: "lg",
        fact: "Ночью хомяки пробегают большие расстояния, а сплошная поверхность бережёт лапки.",
      },
      {
        id: "hamster-house",
        title: "Домик-укрытие",
        icon: hamsterHideout,
        size: "lg",
        fact: "Днём здесь темно и тихо — внутри удобно спать и складывать запасы зерна.",
      },
      {
        id: "hamster-food",
        title: "Зерновой корм",
        icon: hamsterGrainFood,
        size: "md",
        fact: "Хомяку нужна разнообразная смесь злаков и семян без сахара и мёда, с небольшим добавлением белка.",
      },
      {
        id: "hamster-sand-bath",
        title: "Купалка с песком",
        icon: hamsterSandBath,
        size: "md",
        fact: "В мелком песке хомяк чистит шерсть от лишнего жира, вода для этого не нужна.",
      },
      {
        id: "hamster-drinker",
        title: "Поилка",
        icon: hamsterWaterBottle,
        size: "md",
        fact: "Даёт доступ к свежей воде и не намокает подстилку, как открытая миска.",
      },
      {
        id: "hamster-tunnels",
        title: "Тоннели и трубки",
        icon: hamsterTunnel,
        size: "lg",
        fact: "Повторяют привычные норы и дают безопасные маршруты для ночных прогулок.",
      },
    ],
  },
} as const;
