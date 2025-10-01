import {StyleSheet} from "react-native";

// Define a color palette for consistency
const PRIMARY_COLOR = '#4F46E5'; // Indigo
const SECONDARY_COLOR = '#6B7280'; // Dark Grey for secondary actions
const LIGHT_BACKGROUND = '#F9FAFB'; // Light grey/off-white background
const TEXT_COLOR = '#1F2937'; // Dark text
const BORDER_COLOR = '#D1D5DB'; // Light border color

export default StyleSheet.create({
    // --- Layout & Containers ---
    container: {
        flex: 1,
        padding: 24,
        backgroundColor: LIGHT_BACKGROUND,
    },
    card: {
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 12, // More rounded corners
        marginBottom: 20,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 10,
        elevation: 5,
        alignSelf: 'stretch', // Ensure the card takes necessary width
    },
    // --- Typography ---
    title: {
        fontSize: 28,
        fontWeight: '700', // Bold
        textAlign: 'center',
        marginBottom: 10,
        color: PRIMARY_COLOR,
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '500', // Medium weight
        textAlign: 'center',
        marginBottom: 20,
        color: TEXT_COLOR,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: TEXT_COLOR,
        marginBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: BORDER_COLOR,
        paddingBottom: 10,
    },
    reviewText: {
        fontSize: 16,
        color: TEXT_COLOR,
        marginBottom: 8,
        lineHeight: 24,
    },
    // --- Form Elements ---
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: BORDER_COLOR, 
        paddingHorizontal: 15,
        marginBottom: 15,
        borderRadius: 8,
        backgroundColor: "#fff",
        fontSize: 16,
        color: TEXT_COLOR,
    },
    // --- Buttons ---
    buttonContainer: {
        marginTop: 20,
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    buttonPrimary: {
        backgroundColor: PRIMARY_COLOR,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        flex: 1,
        marginHorizontal: 5,
        minHeight: 50, // Ensures consistent button height
        justifyContent: 'center',
    },
    buttonSecondary: {
        backgroundColor: SECONDARY_COLOR, 
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        flex: 1,
        marginHorizontal: 5,
        minHeight: 50,
        justifyContent: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
});
