import rclpy
from rclpy.node import Node
from std_msgs.msg import Float32

class ClearanceMonitor(Node):
    def __init__(self):
        super().__init__('clearance_monitor')
        self.declare_parameter('threshold_m', 0.5)
        self.sub = self.create_subscription(
            Float32, 'distance_m', self.on_reading, 10)

    def on_reading(self, msg):
        threshold = self.get_parameter('threshold_m').value
        state = 'NEAR' if msg.data < threshold else 'CLEAR'
        self.get_logger().info(f'{state}: {msg.data:.2f} m')

def main(args=None):
    rclpy.init(args=args)
    node = ClearanceMonitor()
    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        if rclpy.ok():
            rclpy.shutdown()

if __name__ == '__main__':
    main()
