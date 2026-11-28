export type CampusEvent = {
    id: number;
    title: string;
    date: string;
    place: string;
    seats: number;
}

export const events: CampusEvent[] = [
    {id: 1, title: 'React study night', date:'2026-10-22', place: 'Room 401', seats: 20 },
    {id: 2, title: 'Halloween party', date:'2026-10-31', place: 'Room 2', seats: 7 },
    {id: 3, title: 'Cybersport competition', date:'2026-11-05', place: 'Room 67', seats: 15 },
    {id: 4, title: 'Forest camping', date: '2026-11-08', place: 'Forest', seats: 8},
]