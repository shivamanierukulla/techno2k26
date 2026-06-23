import { createContext, useContext, useState, useEffect } from 'react';
import { fetchEvents as fetchEventsApi } from '../services/api';
import { defaultEvents } from '../data/eventsData';

const EventContext = createContext(null);

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const { data } = await fetchEventsApi();
      setEvents(data);
      setError(null);
    } catch (err) {
      console.warn('API unavailable, using fallback data:', err.message);
      setEvents(defaultEvents);
      setError('Using offline data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const selectEvent = (event) => {
    setSelectedEvent(event);
  };

  const clearSelection = () => {
    setSelectedEvent(null);
  };

  return (
    <EventContext.Provider
      value={{
        events,
        selectedEvent,
        loading,
        error,
        selectEvent,
        clearSelection,
        refreshEvents: loadEvents,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
};

export default EventContext;
