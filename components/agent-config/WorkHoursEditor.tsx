import { useState } from "react";
import { FaClock, FaPlus, FaTrash } from "react-icons/fa";

interface WorkHours {
  day: string;
  open: string;
  close: string;
  isOpen: boolean;
}

interface WorkHoursEditorProps {
  workHours: WorkHours[];
  onChange: (workHours: WorkHours[]) => void;
  t: (key: string) => string;
}

const DAYS_OF_WEEK = [
  { value: "monday", label: "Monday" },
  { value: "tuesday", label: "Tuesday" },
  { value: "wednesday", label: "Wednesday" },
  { value: "thursday", label: "Thursday" },
  { value: "friday", label: "Friday" },
  { value: "saturday", label: "Saturday" },
  { value: "sunday", label: "Sunday" },
];

const TIME_OPTIONS = [
  "00:00", "00:30", "01:00", "01:30", "02:00", "02:30", "03:00", "03:30",
  "04:00", "04:30", "05:00", "05:30", "06:00", "06:30", "07:00", "07:30",
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
  "20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00", "23:30",
];

export default function WorkHoursEditor({ workHours, onChange, t }: WorkHoursEditorProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newHours, setNewHours] = useState<Partial<WorkHours>>({
    day: "monday",
    open: "09:00",
    close: "17:00",
    isOpen: true,
  });

  const addWorkHours = () => {
    if (newHours.day && newHours.open && newHours.close) {
      const existingDay = workHours.find(wh => wh.day === newHours.day);
      if (existingDay) {
        // Update existing day
        onChange(workHours.map(wh => 
          wh.day === newHours.day 
            ? { ...wh, open: newHours.open!, close: newHours.close!, isOpen: newHours.isOpen! }
            : wh
        ));
      } else {
        // Add new day
        onChange([...workHours, newHours as WorkHours]);
      }
      setNewHours({ day: "monday", open: "09:00", close: "17:00", isOpen: true });
      setShowAddForm(false);
    }
  };

  const removeWorkHours = (day: string) => {
    onChange(workHours.filter(wh => wh.day !== day));
  };

  const toggleDayStatus = (day: string) => {
    onChange(workHours.map(wh => 
      wh.day === day ? { ...wh, isOpen: !wh.isOpen } : wh
    ));
  };

  const getDayLabel = (dayValue: string) => {
    return DAYS_OF_WEEK.find(day => day.value === dayValue)?.label || dayValue;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 flex items-center gap-2">
          <FaClock className="text-blue-600 w-4 h-4 sm:w-5 sm:h-5" />
          {t("workHours")}
        </h3>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors w-full sm:w-auto justify-center"
        >
          <FaPlus className="text-xs" />
          {showAddForm ? t("cancel") : t("addHours")}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="bg-gray-50 rounded-lg p-3 sm:p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("day")}
              </label>
              <select
                value={newHours.day}
                onChange={(e) => setNewHours({ ...newHours, day: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              >
                {DAYS_OF_WEEK.map(day => (
                  <option key={day.value} value={day.value}>
                    {day.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("openTime")}
              </label>
              <select
                value={newHours.open}
                onChange={(e) => setNewHours({ ...newHours, open: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              >
                {TIME_OPTIONS.map(time => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t("closeTime")}
              </label>
              <select
                value={newHours.close}
                onChange={(e) => setNewHours({ ...newHours, close: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              >
                {TIME_OPTIONS.map(time => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={newHours.isOpen}
                  onChange={(e) => setNewHours({ ...newHours, isOpen: e.target.checked })}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{t("open")}</span>
              </label>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={addWorkHours}
              className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors flex-1 sm:flex-none"
            >
              {workHours.find(wh => wh.day === newHours.day) ? t("update") : t("add")}
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-gray-500 text-white text-sm rounded-lg hover:bg-gray-600 transition-colors flex-1 sm:flex-none"
            >
              {t("cancel")}
            </button>
          </div>
        </div>
      )}

      {/* Work Hours List */}
      <div className="space-y-2">
        {DAYS_OF_WEEK.map(day => {
          const workHour = workHours.find(wh => wh.day === day.value);
          return (
            <div key={day.value} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-white border border-gray-200 rounded-lg gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <span className="font-medium text-gray-900 min-w-[80px] text-sm sm:text-base">{day.label}</span>
                {workHour ? (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <span className={`text-xs sm:text-sm ${workHour.isOpen ? 'text-green-600' : 'text-red-600'}`}>
                      {workHour.isOpen ? `${workHour.open} - ${workHour.close}` : t("closed")}
                    </span>
                    <button
                      onClick={() => toggleDayStatus(day.value)}
                      className={`px-2 py-1 text-xs rounded transition-colors ${
                        workHour.isOpen 
                          ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                          : 'bg-red-100 text-red-700 hover:bg-red-200'
                      }`}
                    >
                      {workHour.isOpen ? t("open") : t("closed")}
                    </button>
                  </div>
                ) : (
                  <span className="text-xs sm:text-sm text-gray-500">{t("notSet")}</span>
                )}
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto">
                {workHour && (
                  <button
                    onClick={() => {
                      setNewHours(workHour);
                      setShowAddForm(true);
                    }}
                    className="text-blue-600 hover:text-blue-700 text-sm transition-colors"
                  >
                    {t("edit")}
                  </button>
                )}
                {workHour && (
                  <button
                    onClick={() => removeWorkHours(day.value)}
                    className="text-red-600 hover:text-red-700 transition-colors p-1"
                  >
                    <FaTrash className="text-sm" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
} 