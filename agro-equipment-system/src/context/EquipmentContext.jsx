// src/context/EquipmentContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { equipmentAPI, rentalAPI, maintenanceAPI } from '../services/api';

const EquipmentContext = createContext(null);

const initialState = {
    equipment: [],
    allEquipment: [],
    loading: false,
    error: null,
    rentals: [],
    maintenance: [],
    filters: {
        category: '',
        status: '',
        search: '',
        minPrice: '',
        maxPrice: ''
    }
};

const equipmentReducer = (state, action) => {
    switch (action.type) {
        case 'SET_LOADING':
            return { ...state, loading: action.payload };
        
        case 'SET_ERROR':
            return { ...state, error: action.payload, loading: false };
        
        case 'SET_EQUIPMENT':
            return {
                ...state,
                equipment: action.payload,
                allEquipment: action.payload,
                loading: false,
                error: null
            };
        
        case 'SET_RENTALS':
            return { ...state, rentals: action.payload };
        
        case 'SET_MAINTENANCE':
            return { ...state, maintenance: action.payload };
        
        case 'ADD_EQUIPMENT':
            return {
                ...state,
                allEquipment: [...state.allEquipment, action.payload],
                equipment: [...state.equipment, action.payload]
            };
        
        case 'UPDATE_EQUIPMENT':
            return {
                ...state,
                allEquipment: state.allEquipment.map(item =>
                    item.id === action.payload.id ? action.payload : item
                ),
                equipment: state.equipment.map(item =>
                    item.id === action.payload.id ? action.payload : item
                )
            };
        
        case 'DELETE_EQUIPMENT':
            return {
                ...state,
                allEquipment: state.allEquipment.filter(item => item.id !== action.payload),
                equipment: state.equipment.filter(item => item.id !== action.payload)
            };
        
        case 'FILTER_EQUIPMENT':
            const filtered = applyFilters(state.allEquipment, action.payload);
            return { ...state, equipment: filtered, filters: action.payload };
        
        default:
            return state;
    }
};

const applyFilters = (equipment, filters) => {
    if (!equipment || !Array.isArray(equipment)) return [];
    
    return equipment.filter(item => {
        if (filters.category && item.category !== filters.category) return false;
        if (filters.status && item.status !== filters.status) return false;
        if (filters.search && !item.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
        if (filters.minPrice && item.dailyRate < parseFloat(filters.minPrice)) return false;
        if (filters.maxPrice && item.dailyRate > parseFloat(filters.maxPrice)) return false;
        return true;
    });
};

export const EquipmentProvider = ({ children }) => {
    const [state, dispatch] = useReducer(equipmentReducer, initialState);

    // Fetch all equipment from backend
    const fetchEquipment = async () => {
        dispatch({ type: 'SET_LOADING', payload: true });
        try {
            const response = await equipmentAPI.getAll();
            dispatch({ type: 'SET_EQUIPMENT', payload: response.data });
        } catch (error) {
            console.error('Error fetching equipment:', error);
            dispatch({ 
                type: 'SET_ERROR', 
                payload: error.response?.data?.message || 'Failed to fetch equipment' 
            });
        }
    };

    // Add new equipment
    const addEquipment = async (equipmentData) => {
        dispatch({ type: 'SET_LOADING', payload: true });
        try {
            const response = await equipmentAPI.create(equipmentData);
            dispatch({ type: 'ADD_EQUIPMENT', payload: response.data });
            return response.data;
        } catch (error) {
            dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message });
            throw error;
        }
    };

    // Update equipment
    const updateEquipment = async (id, equipmentData) => {
        dispatch({ type: 'SET_LOADING', payload: true });
        try {
            const response = await equipmentAPI.update(id, equipmentData);
            dispatch({ type: 'UPDATE_EQUIPMENT', payload: response.data });
            return response.data;
        } catch (error) {
            dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message });
            throw error;
        }
    };

    // Delete equipment
    const deleteEquipment = async (id) => {
        dispatch({ type: 'SET_LOADING', payload: true });
        try {
            await equipmentAPI.delete(id);
            dispatch({ type: 'DELETE_EQUIPMENT', payload: id });
        } catch (error) {
            dispatch({ type: 'SET_ERROR', payload: error.response?.data?.message });
            throw error;
        }
    };

    // Create rental
    const createRental = async (rentalData) => {
        try {
            const response = await rentalAPI.create(rentalData);
            await fetchEquipment(); // Refresh equipment to update availability
            return response.data;
        } catch (error) {
            console.error('Error creating rental:', error);
            throw error;
        }
    };

    // Fetch user rentals
    const fetchUserRentals = async (userId) => {
        try {
            const response = await rentalAPI.getUserRentals(userId);
            dispatch({ type: 'SET_RENTALS', payload: response.data });
        } catch (error) {
            console.error('Error fetching rentals:', error);
        }
    };

    // Schedule maintenance
    const scheduleMaintenance = async (maintenanceData) => {
        try {
            const response = await maintenanceAPI.schedule(maintenanceData);
            await fetchEquipment(); // Refresh equipment
            return response.data;
        } catch (error) {
            console.error('Error scheduling maintenance:', error);
            throw error;
        }
    };

    // Apply filters
    const filterEquipment = (filters) => {
        dispatch({ type: 'FILTER_EQUIPMENT', payload: filters });
    };

    useEffect(() => {
        fetchEquipment();
    }, []);

    const value = {
        equipment: state.equipment,
        allEquipment: state.allEquipment,
        loading: state.loading,
        error: state.error,
        rentals: state.rentals,
        maintenance: state.maintenance,
        filters: state.filters,
        fetchEquipment,
        addEquipment,
        updateEquipment,
        deleteEquipment,
        createRental,
        fetchUserRentals,
        scheduleMaintenance,
        filterEquipment
    };

    return (
        <EquipmentContext.Provider value={value}>
            {children}
        </EquipmentContext.Provider>
    );
};

export const useEquipment = () => {
    const context = useContext(EquipmentContext);
    if (!context) {
        throw new Error('useEquipment must be used within EquipmentProvider');
    }
    return context;
};