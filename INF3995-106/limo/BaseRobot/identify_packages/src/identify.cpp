#include "ros/ros.h"
#include "std_msgs/String.h"
#include <geometry_msgs/Twist.h>
#include "std_msgs/Int16.h"
#include <sound_play/sound_play.h>
#include <sound_play/SoundRequest.h>
#include <sstream>



class SubscribeAndPublishSound
{
public:
  SubscribeAndPublishSound(ros::NodeHandle n_)
  { 
    n_ = n_;
    
    //Topic you want to publish


    //Topic you want to subscribe
    sub_ =  n_.subscribe("identify", 1000, &SubscribeAndPublishSound::callback,this);
  }

  void play(std::string filepath){
    sc.playWave(filepath);
    ROS_INFO("playing");
  }

  void callback(const std_msgs::Int16::ConstPtr& input)
  {
    int stat = input->data;
    if(stat == 2 ){
      play("/home/nvidia/agilex_ws/src/identify2_packages/include/R2D2.wav");
    }
  }

private:
  ros::NodeHandle n_; 
  ros::Subscriber sub_;
  std::string s;
  sound_play::SoundClient sc;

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
  ros::init(argc, argv, "identify");

  ros::NodeHandle n_;
  SubscribeAndPublishSound SAPObjectSound(n_);

  
  
  ros::spin();
  
  
  return 0;
}
