
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#17181C',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 15,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#303138',
  },

  chatTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },

  model: {
    color: '#D5D6DC',
    backgroundColor: '#292A30',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 9,
    fontSize: 14,
  },

  // Messages area
  messages: {
    flexGrow: 1,
    paddingVertical: 25,
    gap: 25,
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center',
  },

  // User message
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#303A50',
    padding: 15,
    borderRadius: 16,
    borderBottomRightRadius: 4,
    maxWidth: '85%',
  },

  userText: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 24,
  },

  // AI message
  assistantMessage: {
    alignSelf: 'flex-start',
    width: '100%',
    padding: 5,
  },

  assistantName: {
    color: '#6EA8FE',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 12,
  },

  assistantText: {
    color: '#E0E1E6',
    fontSize: 15,
    lineHeight: 26,
  },

  // Message composer
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#292A30',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#3A3B43',
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center',
  },

  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    minHeight: 42,
    maxHeight: 120,
    paddingTop: 10,
    paddingHorizontal: 8,
    textAlignVertical: 'top',
  },

  sendButton: {
    backgroundColor: '#4285F4',
    width: 40,
    height: 40,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },

  sendText: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
  },

});

export default styles;
