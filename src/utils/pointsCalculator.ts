import { SeasonInfo, PointsInfo } from "../types";

const seasons: SeasonInfo[] = [
  { name: "Spring", startMonth: 3, startDay: 1, endMonth: 5, endDay: 31 },
  { name: "Summer", startMonth: 6, startDay: 1, endMonth: 8, endDay: 31 },
  { name: "Fall", startMonth: 9, startDay: 1, endMonth: 11, endDay: 30 },
  { name: "Winter", startMonth: 12, startDay: 1, endMonth: 2, endDay: 28 },
];

export const getDailyPoints = (): PointsInfo => {
  const now = new Date();
  const currentYear = now.getFullYear();

  // Find current season
  let currentSeason = seasons[0];
  let seasonStartDate: Date;

  for (const season of seasons) {
    if (season.name === "Winter") {
      // Winter spans across years
      seasonStartDate = new Date(
        currentYear - 1,
        season.startMonth - 1,
        season.startDay,
      );
      const seasonEndDate = new Date(
        currentYear,
        season.endMonth - 1,
        season.endDay,
      );

      if (now >= seasonStartDate && now <= seasonEndDate) {
        currentSeason = season;
        break;
      }
    } else {
      seasonStartDate = new Date(
        currentYear,
        season.startMonth - 1,
        season.startDay,
      );
      const seasonEndDate = new Date(
        currentYear,
        season.endMonth - 1,
        season.endDay,
      );

      if (now >= seasonStartDate && now <= seasonEndDate) {
        currentSeason = season;
        break;
      }
    }
  }

  // Calculate day within season
  let seasonStart: Date;
  if (currentSeason.name === "Winter") {
    seasonStart = new Date(
      currentYear - 1,
      currentSeason.startMonth - 1,
      currentSeason.startDay,
    );
  } else {
    seasonStart = new Date(
      currentYear,
      currentSeason.startMonth - 1,
      currentSeason.startDay,
    );
  }

  const dayInSeason =
    Math.floor(
      (now.getTime() - seasonStart.getTime()) / (1000 * 60 * 60 * 24),
    ) + 1;

  // Calculate points based on formula
  const points = calculatePoints(dayInSeason);

  return {
    currentSeason: currentSeason.name,
    currentDay: dayInSeason,
    points: points,
  };
};

const calculatePoints = (day: number): number => {
  if (day === 1) return 2;
  if (day === 2) return 3;

  // For day 3+: 100% of day-2 + 60% of day-1
  const day2Points = 3;
  const day1Points = 2;

  return Math.round(day2Points + 0.6 * day1Points);
};

export const formatPoints = (points: number): string => {
  if (points >= 1000) {
    return `${(points / 1000).toFixed(1)}K`;
  }
  return points.toString();
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return "Today";
  } else if (diffDays === 1) {
    return "Yesterday";
  } else if (diffDays <= 7) {
    // Show day name for last 7 days
    const dayNames = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    return dayNames[date.getDay()];
  } else {
    // Show full date for older transactions
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return `${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  }
};

export const formatAmount = (
  amount: number,
  type: "Credit" | "Payment",
): string => {
  if (type === "Payment") {
    return `+$${amount.toFixed(2)}`;
  } else {
    return `$${amount.toFixed(2)}`;
  }
};
