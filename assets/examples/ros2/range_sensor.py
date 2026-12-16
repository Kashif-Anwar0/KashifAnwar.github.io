import rclpy
from rclpy.node import Node
from std_msgs.msg import Float32
import math

class RangeSensor(Node):
    def __init__(self):
        super().__init__('range_sensor')
        self.pub = self.create_publisher(Float32, 'distance_m', 10)
        self.step = 0
        self.timer = self.create_timer(0.5, self.publish_reading)

    def publish_reading(self):
        msg = Float32()
        msg.data = float(0.8 + 0.6 * math.sin(self.step * 0.2))
        self.pub.publish(msg)
        self.get_logger().info(f'Distance: {msg.data:.2f} m')
        self.step += 1

def main(args=None):
    rclpy.init(args=args)
    node = RangeSensor()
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
