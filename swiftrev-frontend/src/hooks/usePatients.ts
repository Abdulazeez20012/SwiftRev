import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as patientsApi from '../api/patients.api';

export const usePatients = (page = 1, limit = 10, search = '') => {
    return useQuery({
        queryKey: ['patients', page, limit, search],
        queryFn: () => patientsApi.getPatients(page, limit, search),
    });
};

export const useCreatePatient = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: patientsApi.createPatient,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['patients'] });
        },
    });
};
