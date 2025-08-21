import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface ScheduleMeetingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (meetingData: any) => void;
  opportunityId: string;
  opportunityName?: string;
}

const ScheduleMeetingModal = ({ open, onOpenChange, onSave, opportunityId, opportunityName }: ScheduleMeetingModalProps) => {
  const [meetingTitle, setMeetingTitle] = useState('');
  const [meetingType, setMeetingType] = useState('');
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [attendees, setAttendees] = useState('');
  const [agendaItems, setAgendaItems] = useState('');

  const handleSchedule = () => {
    // Save meeting data
    const meetingData = {
      title: meetingTitle,
      type: meetingType,
      date: date ? format(date, 'PPP') : '',
      time,
      location,
      attendees,
      agenda: agendaItems
    };
    
    onSave(meetingData);
    
    // Reset form and close modal
    setMeetingTitle('');
    setMeetingType('');
    setDate(undefined);
    setTime('');
    setLocation('');
    setAttendees('');
    setAgendaItems('');
    onOpenChange(false);
  };

  const handleCancel = () => {
    // Reset form and close modal
    setMeetingTitle('');
    setMeetingType('');
    setDate(undefined);
    setTime('');
    setLocation('');
    setAttendees('');
    setAgendaItems('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Schedule Opportunity Meeting</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Meeting Title */}
          <div className="space-y-2">
            <Label htmlFor="meeting-title" className="text-sm font-medium">
              Meeting Title
            </Label>
            <Input
              id="meeting-title"
              placeholder="e.g., Management Presentation, Due Diligence Call"
              value={meetingTitle}
              onChange={(e) => setMeetingTitle(e.target.value)}
              className="w-full"
            />
          </div>

          {/* Meeting Type */}
          <div className="space-y-2">
            <Label htmlFor="meeting-type" className="text-sm font-medium">
              Meeting Type
            </Label>
            <Select value={meetingType} onValueChange={setMeetingType}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="IC Review Session" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ic-review">IC Review Session</SelectItem>
                <SelectItem value="due-diligence">Due Diligence Call</SelectItem>
                <SelectItem value="management-presentation">Management Presentation</SelectItem>
                <SelectItem value="committee-meeting">Committee Meeting</SelectItem>
                <SelectItem value="investor-call">Investor Call</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date and Time Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Date */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "MM/dd/yyyy") : "mm/dd/yyyy"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    className={cn("p-3 pointer-events-auto")}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Time */}
            <div className="space-y-2">
              <Label htmlFor="time" className="text-sm font-medium">Time</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="pl-10"
                  placeholder="--:-- --"
                />
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location" className="text-sm font-medium">
              Location
            </Label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="conference-room-a">Conference Room A</SelectItem>
                <SelectItem value="conference-room-b">Conference Room B</SelectItem>
                <SelectItem value="zoom">Zoom Meeting</SelectItem>
                <SelectItem value="teams">Microsoft Teams</SelectItem>
                <SelectItem value="office-main">Main Office</SelectItem>
                <SelectItem value="client-office">Client Office</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Attendees */}
          <div className="space-y-2">
            <Label htmlFor="attendees" className="text-sm font-medium">
              Attendees
            </Label>
            <Input
              id="attendees"
              placeholder="Enter attendee names (comma separated)"
              value={attendees}
              onChange={(e) => setAttendees(e.target.value)}
              className="w-full"
            />
          </div>

          {/* Agenda Items */}
          <div className="space-y-2">
            <Label htmlFor="agenda" className="text-sm font-medium">
              Agenda Items
            </Label>
            <Textarea
              id="agenda"
              placeholder="Enter agenda items (one per line)"
              value={agendaItems}
              onChange={(e) => setAgendaItems(e.target.value)}
              className="min-h-[120px] resize-none"
            />
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button 
            onClick={handleSchedule}
            className="bg-primary hover:bg-primary/90"
          >
            Schedule Meeting
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ScheduleMeetingModal;