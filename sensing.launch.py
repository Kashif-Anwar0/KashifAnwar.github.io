from launch import LaunchDescription
from launch_ros.actions import Node


def generate_launch_description():
    return LaunchDescription([
        Node(package='kr_sensing', executable='range_sensor',
             output='screen'),
        Node(package='kr_sensing', executable='clearance_monitor',
             parameters=[{'threshold_m': 0.9}],
             output='screen'),
    ])
