
/**
 * Interface for collection block data.
 */
export type CollectionBlockType = {
    [k: string]: {
        label: string;
        children?: CollectionBlockType;
    }
}

/**
 * All the blocks present in the repository.
 * This is used by Menu bar to show the block buttons.
 */
export const collectionBlocks: {
    'blocks': CollectionBlockType,
    'processing': CollectionBlockType,
    'drivers': CollectionBlockType
} = {
    'blocks': {
        'control': {
            'label': 'Control',
            'children': {
                'motorDriver': { 'label': 'MotorDriver' },
                'pid': { 'label': 'PID' },
                'teleoperator': { 'label': 'Teleoperator' }
            }
        },
        'opencv': {
            'label': 'OpenCV',
            'children': {
                'blur': { 'label': 'Blur' },
                'camera': { 'label': 'Camera' },
                'colorFilter': { 'label': 'Color Filter' },
                'contourDetector': { 'label': 'Contour Detector' },
                'cropper': { 'label': 'Cropper' },
                'dilation': { 'label': 'Dilation' },
                'edgeDetector': { 'label': 'Edge Detector' },
                'erosion': { 'label': 'Erosion' },
                'faceDetector': { 'label': 'Face Detector' },
                'imageRead': { 'label': 'Image Read' },
                'screen': { 'label': 'Screen' },
                'threshold': { 'label': 'Threshold' },
                'videoStreamer': { 'label': 'Video Streamer' }
            }
        },
        'rossensors': {
            'label': 'ROS-Sensors',
            'children': {
                'cameraRos': { 'label': 'CameraROS' },
                'odometer': { 'label': 'Odometer' },
                'imu': { 'label': 'IMU' }
            }
        },
        'tensorflow': {
            'label': 'TensorFlow',
            'children': {
                'objectDetector': { 'label': 'Object Detector' }
            }
        }
    },
    'processing': {
        'control': {
            'label': 'Control',
            'children': {
                'pid': { 'label': 'PID' },
            }
        },
        'opencv': {
            'label': 'OpenCV',
            'children': {
                'blur': { 'label': 'Blur' },
                'colorFilter': { 'label': 'Color Filter' },
                'contourDetector': { 'label': 'Contour Detector' },
                'cropper': { 'label': 'Cropper' },
                'dilation': { 'label': 'Dilation' },
                'edgeDetector': { 'label': 'Edge Detector' },
                'erosion': { 'label': 'Erosion' },
                'faceDetector': { 'label': 'Face Detector' },
                'threshold': { 'label': 'Threshold' },
            }
        },
        'tensorflow': {
            'label': 'TensorFlow',
            'children': {
                'objectDetector': { 'label': 'Object Detector' }
            }
        }
    },
    'drivers': {
        'control': {
            'label': 'Control',
            'children': {
                'motorDriver': { 'label': 'MotorDriver' },
                'motorDriverRos2': { 'label': 'MotorDriverROS2' },
                'teleoperator': { 'label': 'Teleoperator' }
            }
        },
        'opencv': {
            'label': 'OpenCV',
            'children': {
                'camera': { 'label': 'Camera' },
                'imageRead': { 'label': 'Image Read' },
                'screen': { 'label': 'Screen' },
                'videoStreamer': { 'label': 'Video Streamer' }
            }
        },
        'rossensors': {
            'label': 'ROS-Sensors',
            'children': {
                'cameraRos': { 'label': 'CameraROS' },
                'odometer': { 'label': 'Odometer' },
                'imu': { 'label': 'IMU' },
                'laserRos': { 'label': 'LaserROS' }
            }
        },
        'ros2sensors': {
            'label': 'ROS2-Sensors',
            'children': {
                'cameraRos2': { 'label': 'CameraROS2' },
                'laserRos2': { 'label': 'LaserROS2' },
            }
        }
    }
}

/**
 * Import the data of specified block
 * @param name Name / type of block
 * @returns Imported json of the specified block
 */
// Use Vite's import.meta.glob to eagerly discover JSON files, 
// ensuring they are correctly bundled and available for dynamic import.
const jsonModules = import.meta.glob('./**/*.json');

export function getCollectionBlock(name: string) {

    switch (name) {
        case 'drivers.control.motorDriver':
            return jsonModules['./control/MotorDriver.json']();
        case 'drivers.control.motorDriverRos2':
            return jsonModules['./control/MotorDriverROS2.json']();
        case 'processing.control.pid':
            return jsonModules['./control/PID.json']();
        case 'drivers.control.teleoperator':
            return jsonModules['./control/Teleoperator.json']();
        case 'processing.opencv.blur':
            return jsonModules['./opencv/Blur.json']();
        case 'drivers.opencv.camera':
            return jsonModules['./opencv/Camera.json']();
        case 'processing.opencv.colorFilter':
            return jsonModules['./opencv/ColorFilter.json']();
        case 'processing.opencv.contourDetector':
            return jsonModules['./opencv/ContourDetector.json']();
        case 'processing.opencv.cropper':
            return jsonModules['./opencv/Cropper.json']();
        case 'processing.opencv.dilation':
            return jsonModules['./opencv/Dilation.json']();
        case 'processing.opencv.edgeDetector':
            return jsonModules['./opencv/EdgeDetector.json']();
        case 'processing.opencv.erosion':
            return jsonModules['./opencv/Erosion.json']();
        case 'processing.opencv.faceDetector':
            return jsonModules['./opencv/FaceDetector.json']();
        case 'drivers.opencv.imageRead':
            return jsonModules['./opencv/ImageRead.json']();
        case 'drivers.opencv.screen':
            return jsonModules['./opencv/Screen.json']();
        case 'processing.opencv.threshold':
            return jsonModules['./opencv/Threshold.json']();
        case 'drivers.opencv.videoStreamer':
            return jsonModules['./opencv/VideoStreamer.json']();
        case 'drivers.rossensors.cameraRos':
            return jsonModules['./ros-sensors/ROSCamera.json']();
        case 'drivers.rossensors.odometer':
            return jsonModules['./ros-sensors/Odometer.json']();
        case 'drivers.rossensors.imu':
            return jsonModules['./ros-sensors/IMU.json']();
        case 'drivers.rossensors.laserRos':
            return jsonModules['./ros-sensors/ROSLaserScan.json']();
        case 'drivers.ros2sensors.cameraRos2':
            return jsonModules['./ros-sensors/ROS2Camera.json']();
        case 'drivers.ros2sensors.laserRos2':
            return jsonModules['./ros-sensors/ROS2LaserScan.json']();
        case 'processing.tensorflow.objectDetector':
            return jsonModules['./tensorflow/ObjectDetector.json']();


        default:
            break;
    }
}
