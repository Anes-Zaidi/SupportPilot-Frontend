import { useState } from "react";
import { Plus, Trash2, Clock, Edit2, X, Check } from "lucide-react";
import { WorkHoursType } from "@/app/(pages)/dashboard/[b_id]/copilots/[id]/knowledge-base/localTypes";
import { Button } from "@/components/ui/button";
import { cn } from "@/app//lib/utils";

interface WorkHoursEditorProps {
  workHours: WorkHoursType[];
  onChange: (workHours: WorkHoursType[]) => void;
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
  const [newHours, setNewHours] = useState<Partial<WorkHoursType>>({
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
        onChange([...workHours, newHours as WorkHoursType]);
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
            <h3 className="text-lg font-medium text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" />
                {t("Operating Hours")}
            </h3>
            <p className="text-sm text-slate-400">What are the hours your work hours?</p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 transition-all border border-indigo-500/50"
        >
          {showAddForm ? <X className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
          {showAddForm ? t("cancel") : t("addHours")}
        </Button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 sm:p-6 space-y-4 animate-in fade-in slide-in-from-top-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                {t("day")}
              </label>
              <select
                value={newHours.day}
                onChange={(e) => setNewHours({ ...newHours, day: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
              >
                {DAYS_OF_WEEK.map(day => (
                  <option key={day.value} value={day.value}>
                    {day.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                {t("openTime")}
              </label>
              <select
                value={newHours.open}
                onChange={(e) => setNewHours({ ...newHours, open: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
              >
                {TIME_OPTIONS.map(time => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                {t("closeTime")}
              </label>
              <select
                value={newHours.close}
                onChange={(e) => setNewHours({ ...newHours, close: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
              >
                {TIME_OPTIONS.map(time => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={newHours.isOpen}
                  onChange={(e) => setNewHours({ ...newHours, isOpen: e.target.checked })}
                  className="w-5 h-5 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-colors"
                />
                <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                    {t("Set as Active")}
                </span>
              </label>
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button
              variant="outline"
              onClick={() => setShowAddForm(false)}
              className="border-slate-700 bg-transparent text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              {t("cancel")}
            </Button>
            <Button
              onClick={addWorkHours}
              className="bg-emerald-600 hover:bg-emerald-500 text-white"
            >
              <Check className="w-4 h-4 mr-2" />
              {workHours.find(wh => wh.day === newHours.day) ? t("update") : t("add")}
            </Button>
          </div>
        </div>
      )}

      {/* Work Hours List */}
      <div className="grid gap-3">
        {DAYS_OF_WEEK.map(day => {
          const workHour = workHours.find(wh => wh.day === day.value);
          const isActive = workHour && workHour.isOpen;
          
          return (
            <div 
                key={day.value} 
                className={cn(
                    "flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border transition-all duration-200",
                    isActive 
                        ? "bg-slate-900/40 border-slate-800 hover:border-slate-700" 
                        : "bg-slate-950 border-slate-800/50 opacity-60 hover:opacity-100"
                )}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="min-w-[100px]">
                    <span className="font-medium text-slate-200 text-sm sm:text-base">{day.label}</span>
                </div>

                {workHour ? (
                  <div className="flex items-center gap-3">
                    {/* Status Badge */}
                    <button
                      onClick={() => toggleDayStatus(day.value)}
                      className={cn(
                        "px-2.5 py-0.5 text-xs font-medium rounded-full border transition-all",
                        isActive
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                          : "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20"
                      )}
                    >
                      {isActive ? t("open") : t("closed")}
                    </button>

                    {/* Time Range */}
                    <span className={cn(
                        "text-sm font-mono", 
                        isActive ? "text-slate-300" : "text-slate-600 line-through"
                    )}>
                      {workHour.open} - {workHour.close}
                    </span>
                  </div>
                ) : (
                  <span className="text-sm italic text-slate-600">{t("Not Configured")}</span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1 mt-3 sm:mt-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                {workHour && (
                  <>
                    <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                            setNewHours(workHour);
                            setShowAddForm(true);
                        }}
                        className="h-8 w-8 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10"
                    >
                        <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => removeWorkHours(day.value)}
                        className="h-8 w-8 text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}