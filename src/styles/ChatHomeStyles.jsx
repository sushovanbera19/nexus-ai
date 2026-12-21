
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  // Main screen
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#17181C',
    minHeight: '100%',
    position: 'relative',
  },

  // Desktop navigation
  sidebar: {
    width: 68,
    backgroundColor: '#111216',
    alignItems: 'center',
    paddingTop: 25,
    gap: 25,
    borderRightWidth: 1,
    borderRightColor: '#292A30',
  },

  logo: {
    color: '#4285F4',
    fontSize: 30,
    marginBottom: 10,
  },

  navItem: {
    width: 42,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#1D1E23',
  },

  navText: {
    color: '#D5D6DC',
    fontSize: 21,
  },

  // Desktop chat history
  chatSidebar: {
    width: 260,
    backgroundColor: '#1D1E23',
    padding: 20,
    borderRightWidth: 1,
    borderRightColor: '#303138',
  },

  brand: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  search: {
    backgroundColor: '#292A30',
    color: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
    marginBottom: 25,
    fontSize: 14,
  },

  sectionTitle: {
    color: '#888A95',
    fontSize: 13,
    marginBottom: 12,
  },

  chatItem: {
    padding: 13,
    borderRadius: 9,
    marginBottom: 5,
  },

  chatText: {
    color: '#D5D6DC',
    fontSize: 14,
  },

  closeMenu: {
    alignSelf: 'flex-end',
    marginBottom: 15,
    padding: 8,
  },

  // Mobile overlay
  mobileOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
    elevation: 20,
  },

  mobileBlur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  mobileBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

  // Mobile drawer
  mobileDrawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: '78%',
    maxWidth: 320,
    backgroundColor: '#1D1E23',
    padding: 20,
    borderRightWidth: 1,
    borderRightColor: '#303138',
    zIndex: 2,
    elevation: 22,
  },

  mobileDrawerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  // Main workspace
  main: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
    minWidth: 0,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  headerText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },

  model: {
    color: '#D5D6DC',
    backgroundColor: '#292A30',
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 9,
    fontSize: 14,
  },

  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#292A30',
    borderRadius: 10,
  },

  // Welcome section
  welcome: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },

  welcomeIcon: {
    color: '#4285F4',
    fontSize: 55,
    marginBottom: 15,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    color: '#999BA5',
    fontSize: 15,
    marginTop: 10,
    textAlign: 'center',
  },

  // Message composer
  bottom: {
    backgroundColor: '#292A30',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: '#3A3B43',
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center',
  },

  messageInput: {
    color: '#FFFFFF',
    fontSize: 16,
    minHeight: 45,
    maxHeight: 130,
    textAlignVertical: 'top',
    paddingTop: 8,
  },

  sendButton: {
    backgroundColor: '#4285F4',
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },

  sendText: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
  },

});

export default styles;
