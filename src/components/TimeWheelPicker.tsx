import WheelPicker from '@quidone/react-native-wheel-picker';
import dayjs from 'dayjs';
import React, { useMemo } from 'react';
import { View } from 'react-native';

import { useTheme } from '@/contexts/ThemeContext';

type Period = 'am' | 'pm';

const PERIODS: { value: Period; label: string }[] = [
  { value: 'am', label: '오전' },
  { value: 'pm', label: '오후' },
];
const HOURS = Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: `${i + 1}` }));
const MINUTES = Array.from({ length: 60 }, (_, i) => ({ value: i, label: String(i).padStart(2, '0') }));

interface TimeWheelPickerProps {
  date: Date;
  onDateChange: (date: Date) => void;
}

const TimeWheelPicker = ({ date, onDateChange }: TimeWheelPickerProps) => {
  const { theme, isDark } = useTheme();

  const hour24 = date.getHours();
  const period: Period = hour24 < 12 ? 'am' : 'pm';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const minute = date.getMinutes();

  const update = (nextPeriod: Period, nextHour12: number, nextMinute: number) => {
    const nextHour24 = (nextHour12 % 12) + (nextPeriod === 'pm' ? 12 : 0);
    onDateChange(dayjs(date).hour(nextHour24).minute(nextMinute).second(0).millisecond(0).toDate());
  };

  const common = useMemo(
    () => ({
      itemHeight: 50,
      visibleItemCount: 5,
      itemTextStyle: { fontSize: 20, color: theme.primaryText, fontWeight: '500' as const },
      overlayItemStyle: isDark ? { backgroundColor: theme.white } : undefined,
      style: { flex: 1 },
    }),
    [theme, isDark],
  );

  return (
    <View style={{ flexDirection: 'row', gap: 12, width: '100%', marginTop: 12 }}>
      <WheelPicker {...common} data={PERIODS} value={period} onValueChanged={({ item }) => update(item.value, hour12, minute)} />
      <WheelPicker {...common} data={HOURS} value={hour12} onValueChanged={({ item }) => update(period, item.value, minute)} />
      <WheelPicker {...common} data={MINUTES} value={minute} onValueChanged={({ item }) => update(period, hour12, item.value)} />
    </View>
  );
};

export default TimeWheelPicker;
