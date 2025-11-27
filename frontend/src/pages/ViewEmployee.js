import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEmployeeById } from '../services/api';
import {
    Container,
    Paper,
    Typography,
    Box,
    Button,
    Grid,
    Avatar,
    Divider,
    Alert,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import EmailIcon from '@mui/icons-material/Email';
import WorkIcon from '@mui/icons-material/Work';
import BusinessIcon from '@mui/icons-material/Business';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

function ViewEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchEmployee();
    }, [id]);

    const fetchEmployee = async () => {
        try {
            setLoading(true);
            const response = await getEmployeeById(id);
            setEmployee(response.data);
            setError('');
        } catch (err) {
            setError('Failed to fetch employee details.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getImageUrl = (filename) => {
        if (!filename || filename === 'default-avatar.png') {
            return 'https://via.placeholder.com/200';
        }
        return `http://localhost:3001/uploads/${filename}`;
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    };

    if (loading) {
        return (
            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Typography>Loading employee details...</Typography>
            </Container>
        );
    }

    if (error) {
        return (
            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Alert severity="error">{error}</Alert>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate('/employees')}
                    sx={{ mt: 2 }}
                >
                    Back to Employee List
                </Button>
            </Container>
        );
    }

    if (!employee) {
        return (
            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Alert severity="warning">Employee not found.</Alert>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate('/employees')}
                    sx={{ mt: 2 }}
                >
                    Back to Employee List
                </Button>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate('/employees')}
                >
                    Back to Employee List
                </Button>
                <Button
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={() => navigate(`/employees/edit/${employee._id}`)}
                >
                    Edit Employee
                </Button>
            </Box>

            <Paper elevation={3} sx={{ p: 4 }}>
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Avatar
                        src={getImageUrl(employee.profilePicture)}
                        alt={employee.first_name}
                        sx={{ width: 200, height: 200, margin: '0 auto', mb: 2 }}
                    />
                    <Typography variant="h4" gutterBottom>
                        {employee.first_name} {employee.last_name}
                    </Typography>
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                        {employee.position}
                    </Typography>
                </Box>

                <Divider sx={{ my: 3 }} />

                <Grid container spacing={3}>
                    <Grid item xs={12}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <EmailIcon sx={{ mr: 2, color: 'primary.main' }} />
                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Email
                                </Typography>
                                <Typography variant="body1">
                                    {employee.email}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <WorkIcon sx={{ mr: 2, color: 'primary.main' }} />
                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Position
                                </Typography>
                                <Typography variant="body1">
                                    {employee.position}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <BusinessIcon sx={{ mr: 2, color: 'primary.main' }} />
                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Department
                                </Typography>
                                <Typography variant="body1">
                                    {employee.department}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <AttachMoneyIcon sx={{ mr: 2, color: 'primary.main' }} />
                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Salary
                                </Typography>
                                <Typography variant="body1">
                                    ${parseFloat(employee.salary).toLocaleString()}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <CalendarTodayIcon sx={{ mr: 2, color: 'primary.main' }} />
                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Date of Joining
                                </Typography>
                                <Typography variant="body1">
                                    {formatDate(employee.date_of_joining)}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Paper>
        </Container>
    );
}

export default ViewEmployee;