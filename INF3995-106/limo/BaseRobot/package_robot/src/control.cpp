#include "ros/ros.h"
#include "std_msgs/String.h"
#include <geometry_msgs/Twist.h>
#include "std_msgs/Int32.h"
#include "std_msgs/Int16.h"
#include <cstdlib> // For system function
#include <thread>




#include <sstream>

// waiting = 0
// running = 1 
// finished = 2
// interrupted = 3

class SubscribeAndPublish
{
public:
  SubscribeAndPublish(ros::NodeHandle n_)
  { 
    n_ = n_;

    namespace_ = ros::this_node::getNamespace();  // possible que ca marche pas a checker
    
    //Topic you want to publish
    pub_1 =  n_.advertise<std_msgs::Int16>("identify", 1000);
    pub_2 =  n_.advertise<std_msgs::Int16>("mission_status", 1000);

    //Topic you want to subscribe
    sub_ =  n_.subscribe("serv_com", 1000, &SubscribeAndPublish::callback,this);


  }

  void callback(const std_msgs::Int32::ConstPtr& input)
  {

  std_msgs::Int16 statusmsg;
  std_msgs::Int16 identifymsg;
  int stat = input->data;

  if(stat == 0){
    statusmsg.data = 1;
    pub_2.publish(statusmsg);
    ROS_INFO("START EXPLO");
    std::thread launch_thread([] {
        system("roslaunch limo_bringup Exploration.launch");
      });
      
     launch_thread.detach(); // Detach the thread to allow it to run independently


  }else if(stat == 1){
    statusmsg.data = 3;
    pub_2.publish(statusmsg);
    ROS_INFO("STOP EXPLO");
    system("rosnode kill explore");

  }else if(stat==2){
    ROS_INFO("IDENTIFY");
    identifymsg.data = 2;
    pub_1.publish(identifymsg); 
  }}

private:
  ros::NodeHandle n_; 
  ros::Publisher pub_1;
  ros::Publisher pub_2;
  ros::Subscriber sub_;
  std::string namespace_;

};//End of class SubscribeAndPublish
/**
 * This tutorial demonstrates simple sending of messages over the ROS system.
 */

int main(int argc, char **argv) 
{
  /**
   * The ros::init() function needs to see argc and argv so that it can perform
   * any ROS arguments and name remapping that were provided at the command line.
   * For programmatic remappings you can use a different version of init() which takes
   * remappings directly, but for most command-line programs, passing argc and argv is
   * the easiest way to do it.  The third argument to init() is the name of the node.
   *
   * You must call one of the versions of ros::init() before using any other
   * part of the ROS system.
   */
  ros::init(argc, argv, "control");

  ros::NodeHandle n_;
  SubscribeAndPublish SAPObject(n_);

  
  
  ros::spin();
  
  
  return 0;
}