
import * as Location from 'expo-location';
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from 'react';

type PrayerTimings = Record<string, string>;

type NextPrayer = {
  name: string;
  arabic: string;
  time: string;
  tomorrow: boolean;
};

type PrayerContextType = {
  method: number;
  setMethod: (method: number) => void;
  timings: PrayerTimings;
  city: string;
  hijriDate: string;
  timezone: string;
  loading: boolean;
  error: string;
  refresh: () => void;
  nextPrayer: NextPrayer | null;
  countdown: string;
};

const prayers = [
  { name: 'Fajr', arabic: 'الفجر' },
  { name: 'Dhuhr', arabic: 'الظهر' },
  { name: 'Asr', arabic: 'العصر' },
  { name: 'Maghrib', arabic: 'المغرب' },
  { name: 'Isha', arabic: 'العشاء' },
];

const PrayerContext = createContext<
  PrayerContextType | undefined
>(undefined);

function getLocalDateTime(date: Date, timezone: string) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone || undefined,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);

  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour'),
    minute: get('minute'),
    second: get('second'),
  };
}

function dateKey(date: Date, timezone: string) {
  const local = getLocalDateTime(date, timezone);

  return `${local.year}-${String(local.month).padStart(2, '0')}-${String(local.day).padStart(2, '0')}`;
}

function toTimestamp(
  day: string,
  time: string,
  timezone: string
) {
  const [year, month, date] = day.split('-').map(Number);

  const [hour, minute] = time
    .split(' ')[0]
    .split(':')
    .map(Number);

  const target = Date.UTC(
    year, month - 1, date, hour, minute
  );

  let guess = target;

  // Convert local prayer time to an actual timestamp.
  for (let i = 0; i < 4; i++) {
    const local = getLocalDateTime(
      new Date(guess),
      timezone
    );

    const represented = Date.UTC(
      local.year,
      local.month - 1,
      local.day,
      local.hour,
      local.minute,
      local.second
    );

    const difference = target - represented;

    if (difference === 0) break;

    guess += difference;
  }

  return guess;
}

export function formatPrayerTime(time: string) {
  if (!time) return '--:--';

  const [hours, minutes] = time
    .split(' ')[0]
    .split(':')
    .map(Number);

  const period = hours >= 12 ? 'PM' : 'AM';

  return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${period}`;
}

export function PrayerProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [method, setMethod] = useState(2);
  const [timings, setTimings] =
    useState<PrayerTimings>({});
  const [tomorrowTimings, setTomorrowTimings] =
    useState<PrayerTimings>({});

  const [city, setCity] = useState('');
  const [hijriDate, setHijriDate] = useState('');
  const [timezone, setTimezone] = useState('');
  const [scheduleDate, setScheduleDate] = useState('');
  const [tomorrowDate, setTomorrowDate] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  const [now, setNow] = useState(Date.now());

  const refresh = () => {
    setRetry((previous) => previous + 1);
  };

  // Update the clock every second
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Refresh automatically when the local date changes
  useEffect(() => {
    if (
      !loading &&
      !error &&
      timezone &&
      scheduleDate &&
      dateKey(new Date(now), timezone) !== scheduleDate
    ) {
      setRetry((previous) => previous + 1);
    }
  }, [now, timezone, scheduleDate, loading, error]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    let timer: ReturnType<typeof setTimeout> | undefined;

    const fetchPrayerTimes = async () => {
      try {
        setLoading(true);
        setError('');

        const enabled =
          await Location.hasServicesEnabledAsync();

        if (!enabled) {
          throw new Error('Location services are disabled.');
        }

        const { status } =
          await Location.requestForegroundPermissionsAsync();

        if (!active) return;

        if (status !== 'granted') {
          throw new Error('Location permission denied.');
        }

        timer = setTimeout(() => {
          controller.abort();

          if (active) {
            active = false;
            setError('Prayer times request timed out.');
            setLoading(false);
          }
        }, 30000);

        // Automatic location detection
        const location =
          await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });

        if (!active) return;

        const { latitude, longitude } = location.coords;

        try {
          const addresses =
            await Location.reverseGeocodeAsync({
              latitude,
              longitude,
            });

          if (!active) return;

          const address = addresses[0];

          setCity(
            [address?.city, address?.region]
              .filter(Boolean)
              .join(', ') || 'Current location'
          );
        } catch {
          if (active) setCity('Current location');
        }

        if (!active) return;

        // Fetch prayer times and identify the timezone
        const response = await fetch(
          `https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=${method}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Unable to retrieve prayer times.');
        }

        const result = await response.json();

        if (!active) return;

        const zone = result.data?.meta?.timezone;

        if (!zone) {
          throw new Error('Location timezone not found.');
        }

        // Determine today and tomorrow in that timezone
        const today = dateKey(new Date(), zone);

        const [year, month, day] =
          today.split('-').map(Number);

        const tomorrow = new Date(
          Date.UTC(year, month - 1, day + 1)
        ).toISOString().slice(0, 10);

        const fetchDay = async (date: string) => {
          const apiDate = date.split('-').reverse().join('-');

          const response = await fetch(
            `https://api.aladhan.com/v1/timings/${apiDate}?latitude=${latitude}&longitude=${longitude}&method=${method}`,
            { signal: controller.signal }
          );

          if (!response.ok) {
            throw new Error('Unable to load prayer schedule.');
          }

          const result = await response.json();

          if (!result.data?.timings) {
            throw new Error('Prayer schedule not found.');
          }

          return result.data;
        };

        const [todayData, tomorrowData] = await Promise.all([
          fetchDay(today),
          fetchDay(tomorrow),
        ]);

        if (!active) return;

        setTimings(todayData.timings);
        setTomorrowTimings(tomorrowData.timings);
        setTimezone(zone);
        setScheduleDate(today);
        setTomorrowDate(tomorrow);

        const hijri = todayData.date?.hijri;

        setHijriDate(
          hijri
            ? `${hijri.day} ${hijri.month.en} ${hijri.year} AH`
            : ''
        );

      } catch (err) {
        if (!active) return;

        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load prayer times.'
        );
      } finally {
        clearTimeout(timer);

        if (active) setLoading(false);
      }
    };

    fetchPrayerTimes();

    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [method, retry]);

  // Determine the upcoming prayer
  let nextPrayer: NextPrayer | null = null;
  let countdown = '--:--:--';
  let nextTimestamp = 0;

  if (!loading && !error && timezone && scheduleDate) {
    for (const prayer of prayers) {
      const time = timings[prayer.name];

      if (!time) continue;

      const timestamp = toTimestamp(
        scheduleDate,
        time,
        timezone
      );

      if (timestamp > now) {
        nextPrayer = {
          ...prayer,
          time,
          tomorrow: false,
        };

        nextTimestamp = timestamp;
        break;
      }
    }

    // After Isha, use tomorrow's actual Fajr time
    if (!nextPrayer && tomorrowTimings.Fajr) {
      nextPrayer = {
        name: 'Fajr',
        arabic: 'الفجر',
        time: tomorrowTimings.Fajr,
        tomorrow: true,
      };

      nextTimestamp = toTimestamp(
        tomorrowDate,
        tomorrowTimings.Fajr,
        timezone
      );
    }

    if (nextPrayer) {
      const seconds = Math.max(
        0,
        Math.ceil((nextTimestamp - now) / 1000)
      );

      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const remainingSeconds = seconds % 60;

      countdown = [
        hours,
        minutes,
        remainingSeconds,
      ]
        .map((value) => String(value).padStart(2, '0'))
        .join(':');
    }
  }

  return (
    <PrayerContext.Provider
      value={{
        method,
        setMethod,
        timings,
        city,
        hijriDate,
        timezone,
        loading,
        error,
        refresh,
        nextPrayer,
        countdown,
      }}
    >
      {children}
    </PrayerContext.Provider>
  );
}

export function usePrayer() {
  const context = useContext(PrayerContext);

  if (!context) {
    throw new Error(
      'usePrayer must be used inside PrayerProvider'
    );
  }

  return context;
}
