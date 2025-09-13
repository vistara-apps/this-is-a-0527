import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Plus,
  Search,
  Filter,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';

const BookingManager = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showNewBookingForm, setShowNewBookingForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock booking data
  const bookings = [
    {
      id: 'BK-001',
      clientName: 'Alice Cooper',
      clientEmail: 'alice@example.com',
      clientPhone: '+1 (555) 123-4567',
      service: 'Design Consultation',
      date: '2024-01-16',
      startTime: '14:00',
      endTime: '15:00',
      status: 'confirmed',
      notes: 'Initial consultation for brand redesign project'
    },
    {
      id: 'BK-002',
      clientName: 'Bob Smith',
      clientEmail: 'bob@example.com',
      clientPhone: '+1 (555) 987-6543',
      service: 'Design Review',
      date: '2024-01-17',
      startTime: '10:00',
      endTime: '11:30',
      status: 'confirmed',
      notes: 'Review final designs for website project'
    },
    {
      id: 'BK-003',
      clientName: 'Carol Davis',
      clientEmail: 'carol@example.com',
      clientPhone: '+1 (555) 456-7890',
      service: 'Strategy Session',
      date: '2024-01-19',
      startTime: '15:00',
      endTime: '16:00',
      status: 'pending',
      notes: 'Marketing strategy planning session'
    }
  ];

  const services = [
    'Design Consultation',
    'Design Review',
    'Strategy Session',
    'Project Planning',
    'Client Onboarding'
  ];

  const [newBooking, setNewBooking] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    service: services[0],
    date: '',
    startTime: '',
    endTime: '',
    notes: ''
  });

  const handleNewBooking = (e) => {
    e.preventDefault();
    // In real app, this would create a new booking
    console.log('Creating new booking:', newBooking);
    setShowNewBookingForm(false);
    setNewBooking({
      clientName: '',
      clientEmail: '',
      clientPhone: '',
      service: services[0],
      date: '',
      startTime: '',
      endTime: '',
      notes: ''
    });
  };

  const filteredBookings = bookings.filter(booking =>
    booking.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.service.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Booking Manager</h1>
          <p className="mt-2 text-text-secondary">
            Manage client appointments and service bookings.
          </p>
        </div>
        <button
          onClick={() => setShowNewBookingForm(true)}
          className="mt-4 sm:mt-0 primary-button flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Booking
        </button>
      </div>

      {/* Calendar View & Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="card">
          <h3 className="text-lg font-medium text-text-primary mb-4">Calendar</h3>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="input-field"
          />
          <div className="mt-4 space-y-2">
            <div className="text-sm font-medium text-text-secondary">Today's Schedule</div>
            {filteredBookings
              .filter(booking => booking.date === selectedDate)
              .map(booking => (
                <div key={booking.id} className="p-2 bg-primary/10 rounded text-sm">
                  <div className="font-medium">{formatTime(booking.startTime)} - {booking.service}</div>
                  <div className="text-text-secondary">{booking.clientName}</div>
                </div>
              ))
            }
            {filteredBookings.filter(booking => booking.date === selectedDate).length === 0 && (
              <div className="text-sm text-text-secondary">No bookings for this date</div>
            )}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Search bookings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 input-field"
                />
              </div>
              <button className="secondary-button flex items-center">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </button>
            </div>
          </div>

          {/* Bookings List */}
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="card hover:shadow-lg transition-shadow duration-200">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-medium text-text-primary">{booking.service}</h3>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-2">
                        <div className="flex items-center text-text-secondary">
                          <User className="w-4 h-4 mr-2" />
                          {booking.clientName}
                        </div>
                        <div className="flex items-center text-text-secondary">
                          <Mail className="w-4 h-4 mr-2" />
                          {booking.clientEmail}
                        </div>
                        <div className="flex items-center text-text-secondary">
                          <Phone className="w-4 h-4 mr-2" />
                          {booking.clientPhone}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center text-text-secondary">
                          <Calendar className="w-4 h-4 mr-2" />
                          {booking.date}
                        </div>
                        <div className="flex items-center text-text-secondary">
                          <Clock className="w-4 h-4 mr-2" />
                          {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
                        </div>
                      </div>
                    </div>

                    {booking.notes && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-md">
                        <p className="text-sm text-text-secondary">{booking.notes}</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 sm:mt-0 sm:ml-6 flex space-x-2">
                    <button className="secondary-button text-sm">Edit</button>
                    <button className="text-red-600 hover:text-red-700 text-sm font-medium">Cancel</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* New Booking Modal */}
      {showNewBookingForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-2xl max-h-90vh overflow-y-auto">
            <h3 className="text-lg font-medium text-text-primary mb-4">Create New Booking</h3>
            <form onSubmit={handleNewBooking} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={newBooking.clientName}
                    onChange={(e) => setNewBooking({ ...newBooking, clientName: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Client Email
                  </label>
                  <input
                    type="email"
                    value={newBooking.clientEmail}
                    onChange={(e) => setNewBooking({ ...newBooking, clientEmail: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Client Phone
                  </label>
                  <input
                    type="tel"
                    value={newBooking.clientPhone}
                    onChange={(e) => setNewBooking({ ...newBooking, clientPhone: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Service
                  </label>
                  <select
                    value={newBooking.service}
                    onChange={(e) => setNewBooking({ ...newBooking, service: e.target.value })}
                    className="input-field"
                  >
                    {services.map(service => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={newBooking.date}
                    onChange={(e) => setNewBooking({ ...newBooking, date: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={newBooking.startTime}
                    onChange={(e) => setNewBooking({ ...newBooking, startTime: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    End Time
                  </label>
                  <input
                    type="time"
                    value={newBooking.endTime}
                    onChange={(e) => setNewBooking({ ...newBooking, endTime: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Notes
                </label>
                <textarea
                  value={newBooking.notes}
                  onChange={(e) => setNewBooking({ ...newBooking, notes: e.target.value })}
                  className="input-field"
                  rows={3}
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowNewBookingForm(false)}
                  className="secondary-button"
                >
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  Create Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingManager;