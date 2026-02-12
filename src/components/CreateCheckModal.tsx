import {
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
  Text
} from 'react-native';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSave: (checked: boolean) => void;
};

export const CreateCheckModal = ({ visible, onClose, onSave }: Props) => {
  
  const handleCreate = (checked: boolean) => {
    if(checked) {
      onSave(checked)
    }
    onClose()
  };

  return (
    <Modal
      animationType="slide"
      visible={visible}
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Create New Task</Text>
          <Text style={styles.desc}>Double-check your task details to ensure everything is correct. Do you want to proceed?</Text>

          <TouchableOpacity style={styles.btn} onPress={() => handleCreate(true)}>
            <Text style={styles.btnText}>Yes, proceed now</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn} onPress={() => handleCreate(false)}>
            <Text style={styles.btnText}>No, let me check</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  modal: {
    padding: 16,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  element: {
    width: 80,
    height: 8,
    backgroundColor: 'rgba(196, 196, 196, 1)',
    borderRadius: 8,
    alignSelf: 'center',
    marginBottom: 24
  },
  img: {
    backgroundColor: 'rgba(246, 247, 250, 1)',
    borderRadius: 8,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 24
  },

  title: {
    textAlign: 'center',
    marginBottom: 4
  },
  desc: {
    textAlign: 'center',
    marginBottom: 32
  },

  btn: {
		paddingVertical: 16,
		backgroundColor: 'rgba(236, 95, 95, 1)',
		borderRadius: 8,
		marginBottom: 16
	},
	btnText: {
		fontSize: 16,
		lineHeight: 24,
		fontWeight: 500,
		fontFamily: 'Roboto',
		textAlign: 'center',
		color: '#FFF',
	}
});
